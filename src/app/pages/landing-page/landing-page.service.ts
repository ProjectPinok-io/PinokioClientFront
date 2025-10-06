import { computed, Injectable, signal } from '@angular/core';
import { mockedPosts } from '../../constants/mocks';
import { Post } from '../../models/post.model';

@Injectable()
export class LandingPageService {
  readonly mockPosts = signal<Post[]>(mockedPosts);

  private readonly filterOptions = signal<{
    sortBy: string;
    showVerifiedOnly: boolean;
    contentTypes: string[];
  }>({
    sortBy: 'recent',
    showVerifiedOnly: false,
    contentTypes: [],
  });

  readonly displayedPosts = computed(() => {
    const posts = this.mockPosts();
    const { showVerifiedOnly, sortBy, contentTypes } = this.filterOptions();

    let filtered = this.filterPosts(posts, showVerifiedOnly);
    filtered = this.filterByContentType(filtered, contentTypes);
    return this.sortPosts(filtered, sortBy);
  });

  setFilterOptions(options: { sortBy: string; showVerifiedOnly: boolean; contentTypes: string[] }) {
    this.filterOptions.set(options);
  }

  filterPosts(posts: Post[], showVerifiedOnly: boolean): Post[] {
    if (!showVerifiedOnly) return posts;
    return posts.filter((post) => post.author.verified);
  }

  filterByContentType(posts: Post[], contentTypes: string[]): Post[] {
    if (contentTypes.length === 0) return posts;

    return posts.filter((post) => {
      const hasImage = !!post.image;
      const includesText = contentTypes.includes('text');
      const includesImages = contentTypes.includes('images');
      const includesLinks = contentTypes.includes('links');

      if (includesText && !includesImages && !includesLinks) {
        return !hasImage;
      }
      if (includesImages && !includesText && !includesLinks) {
        return hasImage;
      }

      return true;
    });
  }

  sortPosts(posts: Post[], sortBy: string): Post[] {
    return [...posts].sort((a, b) => {
      switch (sortBy) {
        case 'likes':
          return b.likes - a.likes;
        case 'retweets':
          return b.retweets - a.retweets;
        case 'replies':
          return b.replies - a.replies;
        default:
          return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      }
    });
  }

  onLike(post: Post) {
    post.likes++;
  }

  onRetweet(post: Post) {
    post.retweets++;
  }

  onReply(post: Post) {
    console.log('Reply to post:', post.id);
  }
}
