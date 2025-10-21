/**
 * KanbanColumn - Componente 100% fiel ao Figma (node-id=4-271)
 * Design System: Figma "Dashboard vue Kanban"
 */

import Image from 'next/image';

interface Task {
  id: number;
  title: string;
  description: string;
  project: string;
  projectId?: string;  // ID do projeto para redirecionamento
  date: string;
  comments: number;
  status: string;
  statusColor: string;
}

interface KanbanColumnProps {
  title: string;
  count: number;
  tasks: Task[];
  statusType: 'todo' | 'inProgress' | 'done';
  onViewTask?: (taskId: number, projectId?: string) => void;  // Callback para ver tarefa
}

export function KanbanColumn({ title, count, tasks, statusType, onViewTask }: KanbanColumnProps) {
  // Cores exatas do Figma por status
  const getColumnStatus = () => {
    switch (statusType) {
      case 'todo':
        return { 
          bg: '#FFE0E0',      // System/Error red light
          text: '#EF4444',    // System/Error red
          label: 'À faire' 
        };
      case 'inProgress':
        return { 
          bg: '#FFF0D7',      // System/Warning orange light
          text: '#E08D00',    // System/Warning orange
          label: 'En cours' 
        };
      case 'done':
        return { 
          bg: '#F1FFF7',      // System/Success green light
          text: '#27AE60',    // System/Success green
          label: 'Terminée' 
        };
    }
  };

  const columnStatus = getColumnStatus();

  return (
    // Frame 15/16/17 - Container da Coluna (layout_RKE99U)
    <div 
      className="kanban-column"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '41px',
        padding: '40px 24px',
        backgroundColor: '#FFFFFF',        // Neutral/White
        border: '1px solid #FFE0E0',      // System/Error red light
        borderRadius: '10px',
        width: '419px',
        minWidth: '419px',
        flexShrink: 0,
        boxSizing: 'border-box'
      }}
    >
      {/* Header - Frame 16 (layout_ETETBG) */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'row',
          gap: '8px',
          alignItems: 'center'
        }}
      >
        {/* Título (Headings/H5) */}
        <h2 
          style={{
            margin: 0,
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 600,
            fontSize: '18px',
            lineHeight: '24.59px',           // 1.366em
            color: '#1F1F1F',                // Neutral/Grey 800
            whiteSpace: 'nowrap'
          }}
        >
          {title}
        </h2>
        
        {/* Tag com contador (layout_8O61U0) */}
        <div 
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '4px 16px',
            gap: '10px',
            backgroundColor: '#E5E7EB',      // Neutral/Grey 200
            borderRadius: '50px',
            height: 'fit-content'
          }}
        >
          <span 
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '14px',
              lineHeight: '16.94px',         // 1.21em
              color: '#6B7280'               // Neutral/Grey 600
            }}
          >
            {count}
          </span>
        </div>
      </div>

      {/* Frame 69 - Container dos Cards (layout_D02GH8) */}
      <div 
        style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '16px' 
        }}
      >
        {tasks.map((task) => (
          // Tâche liste - Card Individual (layout_L9ECHV)
          <div 
            key={task.id}
            className="kanban-task-card"
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '24px',
              padding: '25px 40px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E5E7EB',   // Neutral/Grey 200
              borderRadius: '10px',
              boxSizing: 'border-box'
            }}
          >
            {/* Frame 22 - Container principal do card (layout_Y89FRI) */}
            <div 
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '24px'
              }}
            >
              {/* Frame 68 - Área de conteúdo superior (layout_LXLPO4) */}
              <div 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'row', 
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  alignSelf: 'stretch',
                  gap: '16px',
                  minWidth: 0
                }}
              >
                {/* Frame 21 - Título e Descrição (layout_A37JSZ) */}
                <div 
                  style={{ 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '7px',
                    flex: 1,
                    minWidth: 0,
                    maxWidth: '100%'
                  }}
                >
                  {/* Título (Headings/H5) */}
                  <h3 
                    style={{
                      margin: 0,
                      fontFamily: 'Manrope, sans-serif',
                      fontWeight: 600,
                      fontSize: '18px',
                      lineHeight: '24.59px',
                      color: '#000000',
                      wordWrap: 'break-word',
                      overflowWrap: 'break-word',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical'
                    }}
                  >
                    {task.title}
                  </h3>
                  
                  {/* Descrição (Body/Body s) */}
                  <p 
                    style={{
                      margin: 0,
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '16.94px',
                      color: '#6B7280',          // Neutral/Grey 600
                      wordWrap: 'break-word',
                      overflowWrap: 'break-word',
                      whiteSpace: 'normal'
                    }}
                  >
                    {task.description}
                  </p>
                </div>

                {/* Tag de Status (layout_8O61U0) */}
                <div 
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '4px 16px',
                    gap: '10px',
                    backgroundColor: columnStatus.bg,
                    borderRadius: '50px',
                    height: 'fit-content',
                    flexShrink: 0,
                    minWidth: 'fit-content'
                  }}
                >
                  <span 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '14px',
                      lineHeight: '16.94px',
                      color: columnStatus.text,
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {columnStatus.label}
                  </span>
                </div>
              </div>

              {/* Frame 20 - Meta Info (layout_KHJNUH) */}
              <div 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'row',
                  alignItems: 'center', 
                  gap: '15px',
                  flexWrap: 'nowrap',
                  overflow: 'hidden',
                  maxWidth: '100%'
                }}
              >
                {/* Frame 18 - Projeto (layout_BPN46X) */}
                <div 
                  style={{ 
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '8px',
                    width: 'auto',
                    minWidth: '60px',
                    maxWidth: '107px',
                    flexShrink: 1
                  }}
                >
                  <Image
                    src="/images/icons/folder-icon.svg"
                    alt="Project"
                    width={18}
                    height={14}
                    style={{ flexShrink: 0 }}
                  />
                  <span 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '14.52px',    // Body/Body xs
                      color: '#6B7280',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      flex: 1
                    }}
                  >
                    {task.project}
                  </span>
                </div>

                {/* Line 1 - Separador (layout_4U6MMK) */}
                <div 
                  style={{ 
                    width: '1px',
                    height: '11px',
                    backgroundColor: '#9CA3AF',  // Neutral/Grey 400
                    flexShrink: 1
                  }}
                />

                {/* Frame 19 - Data (layout_NRKNML) */}
                <div 
                  style={{ 
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                    width: 'auto',
                    minWidth: '50px',
                    maxWidth: '80px',
                    flexShrink: 1
                  }}
                >
                  <Image
                    src="/images/icons/calendar-icon.svg"
                    alt="Date"
                    width={15}
                    height={17}
                    style={{ flexShrink: 0 }}
                  />
                  <span 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '14.52px',
                      color: '#6B7280',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {task.date}
                  </span>
                </div>

                {/* Line 2 - Separador */}
                <div 
                  style={{ 
                    width: '1px',
                    height: '11px',
                    backgroundColor: '#9CA3AF',
                    flexShrink: 1
                  }}
                />

                {/* Frame 20 - Comentários (layout_07XNE6) */}
                <div 
                  style={{ 
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: '8px',
                    width: 'auto',
                    minWidth: '32px',
                    maxWidth: '62px',
                    flexShrink: 1
                  }}
                >
                  <Image
                    src="/images/icons/comments-icon.svg"
                    alt="Comments"
                    width={15}
                    height={15}
                    style={{ flexShrink: 0 }}
                  />
                  <span 
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontWeight: 400,
                      fontSize: '12px',
                      lineHeight: '14.52px',
                      color: '#6B7280'
                    }}
                  >
                    {task.comments}
                  </span>
                </div>
              </div>
            </div>

            {/* Frame 23 - Botão Container (layout_3LGRZV) */}
            <div 
              style={{ 
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '37px',
                width: '100%'
              }}
            >
              {/* Button (layout_OGSXZJ) */}
              <button 
                onClick={() => {




                  onViewTask?.(task.id, task.projectId);
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  alignSelf: 'stretch',
                  padding: '13px 20px',
                  gap: '10px',
                  width: '100%',
                  minWidth: '100%',
                  height: '50px',
                  backgroundColor: '#1F1F1F',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  boxSizing: 'border-box',
                  transition: 'background-color 0.2s',
                  position: 'relative',
                  zIndex: 10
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
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '19.36px',       // Body/Body m
                    color: '#FFFFFF',             // Neutral/White
                    textAlign: 'center'
                  }}
                >
                  Voir
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
