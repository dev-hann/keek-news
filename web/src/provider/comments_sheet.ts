import { useCallback, useState } from 'react';
import type { Comment } from '../model/comment';
import type { FeedItemKey } from '../model/feed_item';
import type { MergedDetailMap } from './merged_feed_provider';

/**
 * The comments sheet of a page that lists posts: which post's comments are
 * open, and what the sheet shows for it. The feed and the bookmarks list
 * each have one.
 */
export function useCommentsSheet(details: MergedDetailMap) {
  const [commentsOf, setCommentsOf] = useState<FeedItemKey | null>(null);

  // The sheet opens only from a body that is here. One that left meanwhile, in a reload, leaves an empty sheet.
  const entry = commentsOf === null ? undefined : details.get(commentsOf);
  const comments: Comment[] =
    entry?.status === 'loaded' && entry.detail.status === 'loaded' ? entry.detail.comments : [];

  const open = useCallback((key: FeedItemKey) => setCommentsOf(key), []);
  const close = useCallback(() => setCommentsOf(null), []);

  return {
    open,
    close,
    comments,
    isOpen: commentsOf !== null,
    /** The post whose comments are open; null while none is. */
    key: commentsOf,
  };
}
