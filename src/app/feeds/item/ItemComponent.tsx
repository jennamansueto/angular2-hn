import React from 'react';
import { useSettings } from './SettingsContext';

type FeedType = 'poll' | 'story' | 'job';

interface Comment {
  id: number;
  level: number;
  user: string;
  time: number;
  time_ago: string;
  content: string;
  deleted: boolean;
  comments: Comment[];
}

interface PollResult {
  points: number;
  content: string;
}

interface Story {
  id: number;
  title: string;
  points: number;
  user: string;
  time: number;
  time_ago: number;
  type: FeedType;
  url: string;
  domain: string;
  comments: Comment[];
  comments_count: number;
  poll: PollResult[];
  poll_votes_count: number;
  deleted: boolean;
  dead: boolean;
}

interface ItemComponentProps {
  item: Story;
}

function formatCommentCount(count: number): string {
  if (count === 0) {
    return 'discuss';
  }
  if (count === 1) {
    return '1 comment';
  }
  return `${count} comments`;
}

function ItemComponent({ item }: ItemComponentProps) {
  const { settings } = useSettings();

  const hasUrl = item.url && item.url.indexOf('http') === 0;

  const linkTarget = settings.openLinkInNewTab ? '_blank' : undefined;
  const linkRel = settings.openLinkInNewTab ? 'noopener' : undefined;

  return (
    <div style={{ marginBottom: `${settings.listSpacing}px` }}>
      {hasUrl ? (
        <p className="item-p">
          <a
            className="title"
            style={{ fontSize: `${settings.titleFontSize}px` }}
            href={item.url}
            target={linkTarget}
            rel={linkRel}
          >
            {item.title}
          </a>
          {item.domain && <span className="domain">({item.domain})</span>}
        </p>
      ) : (
        <p className="item-p">
          <a
            className="title"
            style={{ fontSize: `${settings.titleFontSize}px` }}
            href={`/item/${item.id}`}
          >
            {item.title}
          </a>
        </p>
      )}
      <div className="subtext-palm">
        {item.type !== 'job' && (
          <div className="details">
            <span className="name">
              <a href={`/user/${item.user}`}>{item.user}</a>
            </span>
            <span className="right">{item.points} &#9733;</span>
          </div>
        )}
        <div className="details">
          {item.time_ago}
          {item.type !== 'job' && (
            <a href={`/item/${item.id}`} className="comment-number">
              {' '}&bull; {formatCommentCount(item.comments_count)}
            </a>
          )}
        </div>
      </div>
      <div className="subtext-laptop">
        {item.type !== 'job' && (
          <span>
            {item.points} points by{' '}
            <a href={`/user/${item.user}`}>{item.user}</a>
          </span>
        )}
        <span className={item.type !== 'job' ? 'item-details' : undefined}>
          {item.time_ago}
          {item.type !== 'job' && (
            <span>
              {' '}|{' '}
              <a href={`/item/${item.id}`}>
                {formatCommentCount(item.comments_count)}
              </a>
            </span>
          )}
        </span>
      </div>
    </div>
  );
}

export default ItemComponent;
