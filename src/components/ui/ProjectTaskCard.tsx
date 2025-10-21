'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { commentsService } from '@/services/comments';
import { useAuth } from '@/contexts/AuthContext';

interface Assignee {
  initials: string;
  name: string;
}

interface Comment {
  author: string;
  authorInitials: string;
  timestamp: string;
  content: string;
  isOwner?: boolean;
}

interface ProjectTaskCardProps {
  id: string | number;
  projectId: string;
  title: string;
  description: string;
  status: string;
  statusColor: { bg: string; text: string };
  dueDate: string;
  assignees: Assignee[];
  comments: Comment[];
  onEdit?: (taskId: string | number) => void;
  onDelete?: (taskId: string | number) => void;
}

// Componente interno para Status Tag 100% Figma
const StatusTagInline = ({ status, bg, text }: { status: string; bg: string; text: string }) => (
  <div style={{ 
    backgroundColor: bg,
    borderRadius: '50px',
    padding: '4px 16px',
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    whiteSpace: 'nowrap',
    height: 'fit-content'
  }}>
    <span style={{ 
      fontFamily: 'Inter', 
      fontWeight: 400, 
      fontSize: '14px', 
      lineHeight: '16.94px',
      color: text,
      whiteSpace: 'nowrap',
      display: 'block'
    }}>
      {status}
    </span>
  </div>
);

export default function ProjectTaskCard({
  id,
  projectId,
  title,
  description,
  status,
  statusColor,
  dueDate,
  assignees,
  comments,
  onEdit,
  onDelete
}: ProjectTaskCardProps) {
  const { user } = useAuth();
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [localComments, setLocalComments] = useState(comments);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [commentError, setCommentError] = useState('');

  // Mettre à jour les commentaires locaux quand les props changent
  useEffect(() => {
    setLocalComments(comments);
  }, [comments]);

  // Log pour le débogage du statut


  // Fermer le menu en cliquant à l'extérieur
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isMenuOpen && !target.closest('[data-menu="task-actions"]')) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMenuOpen]);

  return (
    <div 
      className="project-task-card"
      style={{ 
        backgroundColor: '#FFFFFF',
        border: '1px solid #E5E7EB',
        borderRadius: '10px',
        padding: '25px 40px',
        width: '1017px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px'
      }}
    >
      {/* Task Header */}
      <div className="project-task-card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        {/* Left: Title + Status + Description */}
        <div className="project-task-card-content" style={{ display: 'flex', flexDirection: 'column', gap: '32px', flex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
            <div style={{ display: 'flex', alignSelf: 'stretch', gap: '8px', alignItems: 'center' }}>
              <h3 style={{ 
                fontFamily: 'Manrope', 
                fontWeight: 600, 
                fontSize: '18px', 
                lineHeight: '24.59px',
                color: '#000000',
                margin: 0 
              }}>
                {title}
              </h3>
              <StatusTagInline status={status} bg={statusColor.bg} text={statusColor.text} />
            </div>
            <p style={{ 
              fontFamily: 'Inter', 
              fontWeight: 400, 
              fontSize: '14px', 
              lineHeight: '16.94px',
              color: '#6B7280',
              margin: 0
            }}>
              {description}
            </p>
          </div>
        </div>

        {/* Right: More Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', flexShrink: 0, position: 'relative' }} data-menu="task-actions">
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            style={{ 
              width: '57px', 
              height: '57px', 
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '10px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: '24px',
              gap: '10px'
            }}
          >
            <svg width="15" height="3.57" viewBox="0 0 15 3.57" fill="none">
              <circle cx="1.785" cy="1.785" r="1.785" fill="#6B7280"/>
              <circle cx="7.5" cy="1.785" r="1.785" fill="#6B7280"/>
              <circle cx="13.215" cy="1.785" r="1.785" fill="#6B7280"/>
            </svg>
          </button>

          {/* Dropdown Menu */}
          {isMenuOpen && (
            <div className="project-task-dropdown" style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              marginTop: '8px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',
              borderRadius: '8px',
              boxShadow: '0px 4px 12px 1px rgba(0, 0, 0, 0.08)',
              zIndex: 1000,
              padding: '25px 40px',
              display: 'flex',
              flexDirection: 'column',
              gap: '32px',
              width: '494px',
              height: '146px',
              boxSizing: 'border-box'
            }}>
              {/* Frame 21 - Título e Descrição */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '7px',
                flex: 1,
                minWidth: 0
              }}>
                <h3 style={{
                  margin: 0,
                  fontFamily: 'Manrope',
                  fontWeight: 600,
                  fontSize: '18px',
                  lineHeight: '24.59px',
                  color: '#000000',
                  wordWrap: 'break-word',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical'
                }}>
                  {title}
                </h3>
                <p style={{
                  margin: 0,
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '14px',
                  lineHeight: '16.94px',
                  color: '#6B7280',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>
                  {description}
                </p>
              </div>

              {/* Frame 20 - Ações (Supprimer e Modifier) */}
              <div style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '15px'
              }}>
              {/* Supprimer */}
              <button
                onClick={() => {

                  setIsMenuOpen(false);
                  if (onDelete) {
                    onDelete(id);
                  }
                }}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: 0
                }}
              >
                <Image
                  src="/images/icons/delete-icon.svg"
                  alt="Supprimer"
                  width={15.7}
                  height={13.91}
                />
                <span style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '14.52px',
                  color: '#6B7280',
                  whiteSpace: 'nowrap'
                }}>
                  Supprimer
                </span>
              </button>

              {/* Divider */}
              <div style={{
                width: '1px',
                height: '11px',
                backgroundColor: '#9CA3AF'
              }}></div>

              {/* Modifier */}
              <button
                onClick={() => {

                  setIsMenuOpen(false);
                  if (onEdit) {
                    onEdit(id);
                  }
                }}
                style={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: 0,
                  width: '62px'
                }}
              >
                <Image
                  src="/images/icons/edit-icon.svg"
                  alt="Modifier"
                  width={13.6}
                  height={13.6}
                />
                <span style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '14.52px',
                  color: '#6B7280',
                  whiteSpace: 'nowrap'
                }}>
                  Modifier
                </span>
              </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Task Meta: Due Date */}
      <div className="project-task-card-meta" style={{ display: 'flex', alignItems: 'center', gap: '4px', width: '145px' }}>
        <span style={{ 
          fontFamily: 'Inter', 
          fontWeight: 400, 
          fontSize: '12px', 
          lineHeight: '14.52px',
          color: '#6B7280'
        }}>
          Échéance :
        </span>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', width: '62px' }}>
          <svg width="15" height="17" viewBox="0 0 15 17" fill="none">
            <rect x="0.5" y="2.5" width="14" height="14" rx="0" stroke="#1F1F1F" strokeWidth="1" fill="none"/>
            <line x1="0.5" y1="6.5" x2="14.5" y2="6.5" stroke="#1F1F1F" strokeWidth="1"/>
            <line x1="3.5" y1="0.5" x2="3.5" y2="4.5" stroke="#1F1F1F" strokeWidth="1"/>
            <line x1="11.5" y1="0.5" x2="11.5" y2="4.5" stroke="#1F1F1F" strokeWidth="1"/>
          </svg>
          <span style={{ 
            fontFamily: 'Inter', 
            fontWeight: 400, 
            fontSize: '12px', 
            lineHeight: '14.52px',
            color: '#1F1F1F'
          }}>
            {dueDate}
          </span>
        </div>
      </div>

      {/* Task Meta: Assignees */}
      <div className="project-task-card-assignees" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ 
          fontFamily: 'Inter', 
          fontWeight: 400, 
          fontSize: '12px', 
          lineHeight: '14.52px',
          color: '#6B7280'
        }}>
          Assigné à :
        </span>
        {assignees.map((assignee, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ 
              width: '27px', 
              height: '27px', 
              backgroundColor: '#E5E7EB',
              border: '1px solid #FFFFFF',
              borderRadius: '13.5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{ 
                fontFamily: 'Inter', 
                fontWeight: 400, 
                fontSize: '10px', 
                lineHeight: '12.1px',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                color: '#0F0F0F'
              }}>
                {assignee.initials}
              </span>
            </div>
            <div style={{ 
              backgroundColor: '#E5E7EB',
              borderRadius: '50px',
              padding: '4px 16px'
            }}>
              <span style={{ 
                fontFamily: 'Inter', 
                fontWeight: 400, 
                fontSize: '14px', 
                lineHeight: '16.94px',
                color: '#6B7280'
              }}>
                {assignee.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="project-task-card-divider" style={{ width: '942px', height: '0px', border: '1px solid #E5E7EB' }}></div>

      {/* Comments Toggle */}
      <div 
        className="project-task-card-comments-toggle"
        onClick={() => setIsCommentsOpen(!isCommentsOpen)}
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          alignSelf: 'stretch', 
          gap: '24px',
          cursor: 'pointer'
        }}
      >
        <span style={{ 
          fontFamily: 'Inter', 
          fontWeight: 400, 
          fontSize: '14px', 
          lineHeight: '16.94px',
          color: '#1F1F1F'
        }}>
          Commentaires ({comments.length})
        </span>
        <svg 
          width="16" 
          height="8" 
          viewBox="0 0 16 8" 
          fill="none"
          style={{
            transform: isCommentsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s'
          }}
        >
          <path d="M1 1L8 7L15 1" stroke="#0F0F0F" strokeWidth="1"/>
        </svg>
      </div>

      {/* Comments Section (when open) */}
      {isCommentsOpen && (
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'flex-end', 
          alignSelf: 'stretch', 
          gap: '16px' 
        }}>
          {/* Existing Comments */}
          {localComments.map((comment, index) => (
            <div 
              key={index}
              style={{ 
                display: 'flex', 
                alignSelf: 'stretch', 
                gap: '14px' 
              }}
            >
              {/* User Icon */}
              <div style={{ 
                width: '27px', 
                height: '27px', 
                backgroundColor: '#E5E7EB',
                border: '1px solid #FFFFFF',
                borderRadius: '13.5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '8.72px 4.98px',
                gap: '4.15px',
                flexShrink: 0
              }}>
                <span style={{ 
                  fontFamily: 'Inter', 
                  fontWeight: 400, 
                  fontSize: '10px', 
                  lineHeight: '12.1px',
                  letterSpacing: '0.02em',
                  textTransform: 'uppercase',
                  color: '#0F0F0F'
                }}>
                  {comment.authorInitials}
                </span>
              </div>

              {/* Comment Content */}
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '10px', 
                padding: '18px 14px',
                backgroundColor: '#F3F4F6',
                borderRadius: '10px',
                flex: 1
              }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignSelf: 'stretch', 
                  gap: '18px' 
                }}>
                  {/* Comment Header */}
                  <div style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center', 
                    alignSelf: 'stretch', 
                    gap: '239px' 
                  }}>
                    <span style={{ 
                      fontFamily: 'Inter', 
                      fontWeight: 400, 
                      fontSize: '10px', 
                      lineHeight: '12.1px',
                      color: '#000000'
                    }}>
                      {comment.author}
                    </span>
                    <span style={{ 
                      fontFamily: 'Inter', 
                      fontWeight: 400, 
                      fontSize: '10px', 
                      lineHeight: '12.1px',
                      color: '#6B7280'
                    }}>
                      {comment.timestamp}
                    </span>
                  </div>

                  {/* Comment Text */}
                  <p style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '10px', 
                    lineHeight: '12.1px',
                    color: '#000000',
                    margin: 0,
                    alignSelf: 'stretch'
                  }}>
                    {comment.content}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {/* Add Comment Section */}
          <div style={{ 
            display: 'flex', 
            alignSelf: 'stretch', 
            gap: '14px' 
          }}>
            {/* User Icon (Current User) */}
            <div style={{ 
              width: '27px', 
              height: '27px', 
              backgroundColor: '#FFE8D9',
              border: '1px solid #FFFFFF',
              borderRadius: '13.5px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8.72px 4.98px',
              gap: '4.15px',
              flexShrink: 0
            }}>
              <span style={{ 
                fontFamily: 'Inter', 
                fontWeight: 400, 
                fontSize: '10px', 
                lineHeight: '12.1px',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
                color: '#0F0F0F'
              }}>
                AD
              </span>
            </div>

            {/* Comment Input */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '10px', 
              padding: '18px 14px',
              backgroundColor: '#F9FAFB',
              borderRadius: '10px',
              flex: 1
            }}>
              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignSelf: 'stretch', 
                gap: '18px' 
              }}>
                <input
                  type="text"
                  placeholder="Ajouter un commentaire..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  style={{ 
                    fontFamily: 'Inter', 
                    fontWeight: 400, 
                    fontSize: '10px', 
                    lineHeight: '12.1px',
                    color: '#000000',
                    background: 'none',
                    border: 'none',
                    outline: 'none',
                    alignSelf: 'stretch',
                    padding: 0
                  }}
                />
              </div>
            </div>
          </div>

          {/* Send Button */}
          <button
            disabled={!newComment.trim() || isSubmitting}
            onClick={async () => {
              if (!newComment.trim() || isSubmitting) return;

              try {
                setIsSubmitting(true);
                setCommentError('');


                // Ajouter un commentaire via le backend
                const comment = await commentsService.addComment({
                  projectId: String(projectId),
                  taskId: String(id),
                  content: newComment.trim()
                });



                // Ajouter le commentaire à la liste locale en utilisant les données du backend
                const newLocalComment: Comment = {
                  author: comment.authorName || user?.name || user?.email || 'Vous',
                  authorInitials: comment.authorName 
                    ? comment.authorName.split(' ').map((p: string) => p[0]).join('').toUpperCase().slice(0, 2)
                    : (user?.name || user?.email || 'U').split(' ').map((p: string) => p[0]).join('').toUpperCase().slice(0, 2),
                  timestamp: new Date(comment.createdAt).toLocaleString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    hour: '2-digit',
                    minute: '2-digit'
                  }),
                  content: comment.content,
                  isOwner: comment.authorId === user?.id
                };

                setLocalComments([...localComments, newLocalComment]);
                setNewComment('');


              } catch (error: any) {
                setCommentError(error.message || 'Erro ao adicionar comentário');
              } finally {
                setIsSubmitting(false);
              }
            }}
            style={{ 
              backgroundColor: newComment.trim() && !isSubmitting ? '#1F1F1F' : '#E5E7EB',
              borderRadius: '10px',
              padding: '13px 74px',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              border: 'none',
              cursor: newComment.trim() && !isSubmitting ? 'pointer' : 'not-allowed',
              height: '50px',
              transition: 'background-color 0.2s'
            }}
          >
            <span style={{ 
              fontFamily: 'Inter', 
              fontWeight: 400, 
              fontSize: '16px', 
              lineHeight: '19.36px',
              color: newComment.trim() && !isSubmitting ? '#FFFFFF' : '#9CA3AF'
            }}>
              {isSubmitting ? 'Envoi...' : 'Envoyer'}
            </span>
          </button>

          {/* Error message */}
          {commentError && (
            <div
              style={{
                padding: '12px',
                backgroundColor: '#FEE2E2',
                border: '1px solid #EF4444',
                borderRadius: '4px',
                marginTop: '8px'
              }}
            >
              <span style={{ 
                fontFamily: 'Inter', 
                fontSize: '12px', 
                color: '#DC2626' 
              }}>
                {commentError}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
