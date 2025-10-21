'use client';

import React, { useState } from 'react';
import Modal from './Modal';

interface AITaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit?: (taskData: {
    title: string;
    description: string;
    priority?: string;
    estimatedDuration?: string;
  }) => void;
  projectName?: string;
}

interface GeneratedTask {
  title: string;
  description: string;
  priority: string;
  estimatedDuration: string;
}

export default function AITaskModal({ isOpen, onClose, onSubmit, projectName }: AITaskModalProps) {
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedTask, setGeneratedTask] = useState<GeneratedTask | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Adicionar estilo global para placeholder
  if (typeof window !== 'undefined' && !document.getElementById('ai-modal-styles')) {
    const style = document.createElement('style');
    style.id = 'ai-modal-styles';
    style.textContent = `.ai-task-input::placeholder { color: #9CA3AF; opacity: 1; }`;
    document.head.appendChild(style);
  }

  const handleGenerate = async () => {
    if (!description.trim()) return;

    try {
      setIsGenerating(true);
      setError(null);
      setGeneratedTask(null);



      const response = await fetch('/api/ai/generate-task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          description: description,
          projectContext: projectName || 'Projet général'
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Erreur lors de la génération');
      }


      setGeneratedTask(data.task);

    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleUseTask = () => {
    if (generatedTask && onSubmit) {
      onSubmit(generatedTask);
      handleClose();
    }
  };

  const handleClose = () => {
    setDescription('');
    setGeneratedTask(null);
    setError(null);
    setIsGenerating(false);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
        <div
          style={{
            width: '598px',
            height: '797px',
            maxWidth: '90vw',
            maxHeight: '90vh',
            padding: '79px 52px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            gap: '56px',
            position: 'relative',
            overflow: 'hidden',
            boxSizing: 'border-box'
          }}
        >
        {/* Close Button */}
        <button
          onClick={handleClose}
          style={{
            position: 'absolute',
            top: '37px',
            right: '39px',
            width: '14.33px',
            height: '14.33px',
            border: 'none',
            backgroundColor: 'transparent',
            cursor: 'pointer',
            padding: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          aria-label="Fermer"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L14 14M14 1L1 14" stroke="#6B7280" strokeWidth="1" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Content */}
        <div
          style={{
            width: '100%',
            maxWidth: '494px',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
            flex: 1,
            overflow: 'hidden'
          }}
        >
          {/* Title with Star */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              width: '100%'
            }}
          >
            <img
              src="/icons/star_1.svg"
              alt="Star"
              width={21}
              height={21}
              style={{
                width: '21px',
                height: '21px',
                filter: 'brightness(0) saturate(100%) invert(59%) sepia(71%) saturate(2799%) hue-rotate(343deg) brightness(102%) contrast(101%)'
              }}
            />
            <h2
              style={{
                fontFamily: 'Manrope',
                fontWeight: 600,
                fontSize: '24px',
                lineHeight: '1.366em',
                color: '#1F1F1F',
                margin: 0
              }}
            >
              Créer une tâche
            </h2>
          </div>

          {/* Content Area - Lista de tâches */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignSelf: 'stretch',
              gap: '24px',
              width: '100%',
              flex: 1,
              overflowY: 'auto',
              overflowX: 'hidden',
              maxHeight: '300px'
            }}
          >
            {/* Loading State */}
            {isGenerating && (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '16px',
                height: '100%'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  border: '3px solid #E5E7EB',
                  borderTop: '3px solid #D3590B',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }} />
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
                <p style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  color: '#6B7280',
                  textAlign: 'center'
                }}>
                  Génération de la tâche en cours...<br/>
                  <span style={{ fontSize: '12px' }}>Cela peut prendre quelques secondes</span>
                </p>
              </div>
            )}

            {/* Error State */}
            {error && !isGenerating && (
              <div style={{
                padding: '16px',
                backgroundColor: '#FEE2E2',
                border: '1px solid #EF4444',
                borderRadius: '8px'
              }}>
                <p style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  color: '#DC2626',
                  margin: 0
                }}>
                  ❌ {error}
                </p>
              </div>
            )}

            {/* Generated Task Card - Figma Design */}
            {generatedTask && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '25px 40px',
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E5E7EB',
                  borderRadius: '10px',
                  width: '100%',
                  boxSizing: 'border-box'
                }}
              >
                {/* Frame 22 - Content wrapper */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '32px',
                    flex: 1
                  }}
                >
                  {/* Frame 21 - Title & Description */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '7px',
                      alignSelf: 'stretch'
                    }}
                  >
                    {/* Nom de la tâche */}
                    <div
                      style={{
                        fontFamily: 'Manrope',
                        fontWeight: 600,
                        fontSize: '18px',
                        lineHeight: '1.366em',
                        color: '#000000'
                      }}
                    >
                      {generatedTask.title}
                    </div>

                    {/* Description de la tâche */}
                    <div
                      style={{
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: '1.21em',
                        color: '#6B7280',
                        wordWrap: 'break-word'
                      }}
                    >
                      {generatedTask.description}
                    </div>
                  </div>

                  {/* Frame 20 - Actions (embaixo da descrição) */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: '15px'
                    }}
                  >
                  {/* Supprimer */}
                  <button
                    onClick={() => {
                      setGeneratedTask(null);
                      setDescription('');
                    }}
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: '4px',
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  >
                    <img
                      src="/images/icons/delete-icon.svg"
                      alt="Supprimer"
                      width={15.7}
                      height={13.91}
                      style={{
                        width: '15.7px',
                        height: '13.91px'
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '14.52px',
                        color: '#6B7280',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      Supprimer
                    </span>
                  </button>

                  {/* Line separator */}
                  <div
                    style={{
                      width: '1px',
                      height: '11px',
                      backgroundColor: '#9CA3AF'
                    }}
                  />

                  {/* Modifier (Use task) */}
                  <button
                    onClick={handleUseTask}
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: '4px',
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      width: '62px'
                    }}
                  >
                    <img
                      src="/images/icons/edit-icon.svg"
                      alt="Modifier"
                      width={13.6}
                      height={13.6}
                      style={{
                        width: '13.6px',
                        height: '13.6px'
                      }}
                    />
                    <span
                      style={{
                        fontFamily: 'Inter',
                        fontWeight: 400,
                        fontSize: '12px',
                        lineHeight: '14.52px',
                        color: '#6B7280',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      Modifier
                    </span>
                  </button>
                </div>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!generatedTask && !isGenerating && !error && (
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                minHeight: '200px',
                gap: '16px',
                color: '#9CA3AF'
              }}>
                {/* Light bulb icon */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 21h6M12 3a6 6 0 0 1 4.891 9.476c-.811 1.152-1.391 2.414-1.391 3.774V17a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-.75c0-1.36-.58-2.622-1.391-3.774A6 6 0 0 1 12 3z" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <p style={{
                  fontFamily: 'Inter',
                  fontSize: '14px',
                  textAlign: 'center',
                  margin: 0,
                  lineHeight: '1.5'
                }}>
                  Décrivez votre tâche ci-dessous<br/>
                  et l'IA la générera pour vous
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section - Button + Input */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px',
            marginTop: 'auto',
            width: '100%',
            maxWidth: '494px'
          }}
        >
          {/* Ajouter les tâches button - Only show if task is generated */}
          {generatedTask && !isGenerating && (
            <>
              <button
                onClick={handleUseTask}
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '13px 0',
                  width: '181px',
                  height: '50px',
                  backgroundColor: '#1F1F1F',
                  borderRadius: '10px',
                  border: 'none',
                  cursor: 'pointer',
                  boxSizing: 'border-box'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#000000'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1F1F1F'}
              >
                <span
                  style={{
                    fontFamily: 'Inter',
                    fontWeight: 400,
                    fontSize: '16px',
                    lineHeight: '1.21em',
                    color: '#FFFFFF',
                    textAlign: 'center',
                    whiteSpace: 'nowrap'
                  }}
                >
                  + Ajouter les tâches
                </span>
              </button>

              {/* Line separator */}
              <div
                style={{
                  width: '100%',
                  maxWidth: '600px',
                  height: '0px',
                  border: '1px solid #E5E7EB'
                }}
              />
            </>
          )}

          {/* Input Section */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: '14px',
              width: '100%'
            }}
          >
            <div
              style={{
                width: '494px',
                height: '60px',
                padding: '18px 32px',
                backgroundColor: '#F9FAFB',
                borderRadius: '80px',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '10px',
                boxSizing: 'border-box'
              }}
            >
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez les tâches que vous souhaitez ajouter..."
                disabled={isGenerating}
                style={{
                  border: 'none',
                  outline: 'none',
                  backgroundColor: 'transparent',
                  fontFamily: 'Inter',
                  fontWeight: 400,
                  fontSize: '10px',
                  lineHeight: '1.21em',
                  color: '#000000',
                  flex: 1,
                  opacity: isGenerating ? 0.5 : 1
                }}
                className="ai-task-input"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !isGenerating) {
                    handleGenerate();
                  }
                }}
              />
              
              {/* IA Button */}
              <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !description.trim()}
                  style={{
                    width: '24px',
                    height: '24px',
                    border: 'none',
                    cursor: (isGenerating || !description.trim()) ? 'not-allowed' : 'pointer',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: (isGenerating || !description.trim()) ? '#9CA3AF' : '#D3590B',
                    borderRadius: '50%',
                    opacity: 1,
                    transition: 'background-color 0.2s'
                  }}
                >
                  <img
                    src="/icons/star_1.svg"
                    alt="IA"
                    width={12}
                    height={12}
                    style={{
                      filter: 'brightness(0) invert(1)'
                    }}
                  />
                </button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
