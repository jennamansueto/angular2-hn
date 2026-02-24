import React, { useState } from 'react';
import DOMPurify from 'dompurify';
import './comment.component.scss';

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

interface CommentComponentProps {
    comment: Comment;
}

function CommentComponent({ comment }: CommentComponentProps) {
    const [collapse, setCollapse] = useState(false);

    if (comment.deleted) {
        return (
            <div>
                <div className="deleted-meta">
                    <span className="collapse">[deleted]</span> | Comment Deleted
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className={`meta${collapse ? ' meta-collapse' : ''}`}>
                <span className="collapse" onClick={() => setCollapse(!collapse)}>
                    [{collapse ? '+' : '-'}]
                </span>{' '}
                <a href={`/user/${comment.user}`}>{comment.user}</a>
                <span className="time">{comment.time_ago}</span>
            </div>
            <div className="comment-tree">
                <div hidden={collapse}>
                    <p
                        className="comment-text"
                        dangerouslySetInnerHTML={{
                            __html: DOMPurify.sanitize(comment.content),
                        }}
                    />
                    <ul className="subtree">
                        {comment.comments.map((subComment) => (
                            <li key={subComment.id}>
                                <CommentComponent comment={subComment} />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default CommentComponent;
