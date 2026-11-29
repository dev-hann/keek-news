import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { FeedItem } from '../../src/model/feed_item';
import type { ErrorPostDetail } from '../../src/model/post_detail';
import { ParseFailure, ServerFailure } from '../../src/model/failures';
import { UNKNOWN } from '../../src/utils/error_report';

const toast = { success: vi.fn(), error: vi.fn() };
const copyText = vi.fn();
const bookmarks = { isBookmarked: vi.fn(), toggle: vi.fn() };
/** The update use case, as the shell answers it: whether it is there, and what version it tells. */
const update = { canCheck: vi.fn(), installed: vi.fn() };

let actions: typeof import('../../src/provider/post_actions');

const post: FeedItem = {
  community: 'humoruniv',
  id: '7',
  title: '제목입니다',
  url: '/board/read.html?table=pds&number=7',
  author: '길동이',
  recommendCount: 3,
  commentCount: 1,
  viewCount: 20,
};

beforeEach(async () => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.doMock('sonner', () => ({ toast }));
  vi.doMock('../../src/utils/clipboard', () => ({ copyText }));
  vi.doMock('../../src/provider/bookmark_provider', () => ({ bookmarkNotifier: () => bookmarks }));
  vi.doMock('../../src/service/service_locator', () => ({ updateUseCase: () => update }));
  actions = await import('../../src/provider/post_actions');
});

describe('toggleBookmark', () => {
  it('saves a post that is not saved, with what the listing knows about it, and says nothing', async () => {
    bookmarks.isBookmarked.mockReturnValue(false);
    bookmarks.toggle.mockResolvedValue(true);
    const before = Date.now();

    await actions.toggleBookmark(post);

    expect(bookmarks.toggle).toHaveBeenCalledTimes(1);
    const [saved] = bookmarks.toggle.mock.calls[0];
    expect(saved).toMatchObject({
      community: 'humoruniv',
      id: '7',
      title: '제목입니다',
      url: post.url,
    });
    expect(saved.savedAt.getTime()).toBeGreaterThanOrEqual(before);
    expect(toast.error).not.toHaveBeenCalled();
    expect(toast.success).not.toHaveBeenCalled();
  });

  it('unsaves a post that is saved', async () => {
    bookmarks.isBookmarked.mockReturnValue(true);
    bookmarks.toggle.mockResolvedValue(false);

    await actions.toggleBookmark(post);

    expect(toast.error).not.toHaveBeenCalled();
  });

  it('says so when saving did not work', async () => {
    bookmarks.isBookmarked.mockReturnValue(false);
    bookmarks.toggle.mockResolvedValue(false);

    await actions.toggleBookmark(post);

    expect(toast.error).toHaveBeenCalledWith('저장하지 못했어요');
  });

  it('says so when unsaving did not work', async () => {
    bookmarks.isBookmarked.mockReturnValue(true);
    bookmarks.toggle.mockResolvedValue(true);

    await actions.toggleBookmark(post);

    expect(toast.error).toHaveBeenCalledWith('저장을 취소하지 못했어요');
  });
});

describe('copyPostLink', () => {
  it('copies the address of the post on its site and says so', async () => {
    copyText.mockResolvedValue(true);

    await actions.copyPostLink(post);

    expect(copyText).toHaveBeenCalledWith(
      'https://m.humoruniv.com/board/read.html?table=pds&number=7'
    );
    expect(toast.success).toHaveBeenCalledWith('링크를 복사했어요');
  });

  it('says so when the copy did not work', async () => {
    copyText.mockResolvedValue(false);

    await actions.copyPostLink(post);

    expect(toast.error).toHaveBeenCalledWith('링크를 복사하지 못했습니다');
  });
});

describe('copyPostError', () => {
  const error: ErrorPostDetail = {
    id: 7,
    community: 'humoruniv',
    status: 'error',
    failure: new ParseFailure('본문 없음'),
  };

  /** The report that was copied in the shell, which tells `version` — or fails to, on `null`. */
  async function copiedInShell(version: string | null): Promise<string> {
    update.canCheck.mockReturnValue(true);
    update.installed.mockResolvedValue(
      version === null
        ? { ok: false, failure: new ServerFailure('device_info answered nothing') }
        : { ok: true, value: { version, support: 'native' } }
    );
    copyText.mockResolvedValue(true);

    await actions.copyPostError(post, error);

    expect(copyText).toHaveBeenCalledTimes(1);
    return copyText.mock.calls[0][0];
  }

  it('names the version that is installed — the one the 앱 버전 row of Settings names — and the web app’s', async () => {
    const report = await copiedInShell('4.1.0');

    expect(report).toContain('게시글ID: 7');
    expect(report).toContain('앱버전: 4.1.0');
    expect(report).toContain(`웹버전: ${__WEB_VERSION__}`);
    expect(toast.success).toHaveBeenCalledWith('오류 정보를 복사했어요');
  });

  it('on a shell that stayed at its last manual version, names that one, not the version of the build', async () => {
    const report = await copiedInShell('4.0.0');

    expect(report).toContain('앱버전: 4.0.0');
    expect(report).not.toContain(`앱버전: ${__APP_VERSION__}`);
  });

  it('outside the shell: the version of the build, and the shell is not asked', async () => {
    update.canCheck.mockReturnValue(false);
    copyText.mockResolvedValue(true);

    await actions.copyPostError(post, error);

    expect(update.installed).not.toHaveBeenCalled();
    expect(copyText.mock.calls[0][0]).toContain(`앱버전: ${__APP_VERSION__}`);
  });

  it('on a shell that could not tell: not known, and never another number in its place', async () => {
    const report = await copiedInShell(null);

    expect(report).toContain(`앱버전: ${UNKNOWN}`);
    expect(report).not.toContain(`앱버전: ${__APP_VERSION__}`);
  });

  it('says so when the copy did not work', async () => {
    update.canCheck.mockReturnValue(false);
    copyText.mockResolvedValue(false);

    await actions.copyPostError(post, error);

    expect(toast.error).toHaveBeenCalledWith('오류 정보를 복사하지 못했습니다');
  });
});
