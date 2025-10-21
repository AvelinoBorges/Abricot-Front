/**
 * TaskItemCard - Componente para cards de tarefa no Dashboard
 */

import Image from 'next/image';

interface TaskItemCardProps {
  task: {
    id: number;
    title: string;
    description: string;
    project: string;
    projectId?: string;  // ID do projeto para redirecionamento
    date: string;
    comments: number;
    status: string;
    statusColor: string;
  };
  layout?: 'horizontal' | 'vertical';
  onViewTask?: (taskId: number, projectId?: string) => void;  // Callback para ver tarefa
}

export function TaskItemCard({ task, layout = 'horizontal', onViewTask }: TaskItemCardProps) {
  const getStatusColors = (color: string) => {
    switch (color) {
      case 'red':
        return { bg: '#FFE0E0', text: '#EF4444', label: 'À faire' };
      case 'orange':
        return { bg: '#FFF0D7', text: '#E08D00', label: 'En cours' };
      case 'green':
        return { bg: '#F1FFF7', text: '#27AE60', label: 'Terminée' };
      default:
        return { bg: '#F3F4F6', text: '#6B7280', label: task.status };
    }
  };

  const statusColors = getStatusColors(task.statusColor);

  // Layout Horizontal (Liste)
  if (layout === 'horizontal') {
    return (
      <div 
        className="task-card-horizontal"
        style={{
          width: '100%',
          backgroundColor: '#FFFFFF',
          border: '1px solid #E5E7EB',
          borderRadius: '10px',
          padding: '25px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '32px',
          minWidth: 0
        }}
      >
        {/* Task Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', flex: 1, minWidth: 0, maxWidth: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', width: '100%', minWidth: 0 }}>
            <h3 
              style={{
                fontFamily: 'Manrope',
                fontWeight: 600,
                fontSize: '18px',
                lineHeight: '1.366',
                color: '#000000',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                wordWrap: 'break-word',
                margin: 0
              }}
            >
              {task.title}
            </h3>
            <p 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '1.21',
                color: '#6B7280',
                wordWrap: 'break-word',
                overflowWrap: 'break-word',
                whiteSpace: 'normal',
                margin: 0
              }}
            >
              {task.description}
            </p>
          </div>

          {/* Meta Info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <div style={{ width: '107px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Image
                src="/images/icons/folder-icon.svg"
                alt="Project"
                width={18}
                height={14}
              />
              <span 
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '1.21',
                  color: '#6B7280'
                }}
              >
                {task.project}
              </span>
            </div>

            {/* Separator */}
            <div style={{ width: '0px', height: '11px', border: '1px solid #9CA3AF' }}></div>

            <div style={{ width: '62px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <Image
                src="/images/icons/calendar-icon.svg"
                alt="Date"
                width={15}
                height={17}
              />
              <span 
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '1.21',
                  color: '#6B7280'
                }}
              >
                {task.date}
              </span>
            </div>

            {/* Separator */}
            <div style={{ width: '0px', height: '11px', border: '1px solid #9CA3AF' }}></div>

            <div style={{ width: '62px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Image
                src="/images/icons/comments-icon.svg"
                alt="Comments"
                width={15}
                height={15}
              />
              <span 
                style={{
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '12px',
                  lineHeight: '1.21',
                  color: '#6B7280'
                }}
              >
                {task.comments}
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div 
          className="task-card-actions"
          style={{ 
            width: '121px', 
            minWidth: '121px',
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'flex-start', 
            gap: '37px',
            flexShrink: 0
          }}
        >
          {/* Status Tag */}
          <div 
            style={{
              backgroundColor: statusColors.bg,
              borderRadius: '50px',
              padding: '4px 16px'
            }}
          >
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '1.21',
                color: statusColors.text
              }}
            >
              {statusColors.label}
            </span>
          </div>

          {/* View Button */}
          <button 
            onClick={() => {



              onViewTask?.(task.id, task.projectId);
            }}
            style={{
              width: '121px',
              height: '50px',
              backgroundColor: '#1F1F1F',
              borderRadius: '10px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#000000';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#1F1F1F';
            }}
          >
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '1.21',
                color: '#FFFFFF'
              }}
            >
              Voir
            </span>
          </button>
        </div>
      </div>
    );
  }

  // Layout Vertical (Kanban)
  return (
    <div 
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '32px',
        padding: '25px 40px',
        backgroundColor: '#FFFFFF',
        border: '1px solid #E5E7EB',
        borderRadius: '10px'
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', gap: '32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', flex: 1, minWidth: 0 }}>
            <h3 
              style={{
                fontFamily: 'Manrope',
                fontWeight: 600,
                fontSize: '18px',
                lineHeight: '1.366',
                color: '#000000',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                wordWrap: 'break-word'
              }}
            >
              {task.title}
            </h3>
            <p 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '1.21',
                color: '#6B7280',
                wordWrap: 'break-word',
                overflowWrap: 'break-word',
                whiteSpace: 'normal'
              }}
            >
              {task.description}
            </p>
          </div>
        </div>

        {/* Meta Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ width: '107px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Image
              src="/images/icons/folder-icon.svg"
              alt="Project"
              width={18}
              height={14}
            />
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '1.21',
                color: '#6B7280'
              }}
            >
              {task.project}
            </span>
          </div>

          <div style={{ width: '0px', height: '11px', border: '1px solid #9CA3AF' }}></div>

          <div style={{ width: '62px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <Image
              src="/images/icons/calendar-icon.svg"
              alt="Date"
              width={15}
              height={17}
            />
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '1.21',
                color: '#6B7280'
              }}
            >
              {task.date}
            </span>
          </div>

          <div style={{ width: '0px', height: '11px', border: '1px solid #9CA3AF' }}></div>

          <div style={{ width: '62px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Image
              src="/images/icons/comments-icon.svg"
              alt="Comments"
              width={15}
              height={15}
            />
            <span 
              style={{
                fontFamily: 'Inter',
                fontWeight: 400,
                fontSize: '12px',
                lineHeight: '1.21',
                color: '#6B7280'
              }}
            >
              {task.comments}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
