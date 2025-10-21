/**
 * Page mot de passe oublié
 */

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LogoWithText, Button, Input, Card, CardContent } from '@/components/ui';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';
import { authService } from '@/services/auth';
import { useFormValidation, commonValidationRules } from '@/hooks/useFormValidation';

function ForgotPasswordPageContent() {
  const [formData, setFormData] = useState({ email: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { errors, validate, validateAll, clearError } = useFormValidation({
    email: commonValidationRules.email,
  });

  const handleInputChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      clearError(name);
    }
    
    if (error) {
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateAll(formData)) {
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      await authService.forgotPassword(formData.email);
      setIsSuccess(true);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Erreur lors de l\'envoi';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <LogoWithText size="lg" />
            <div className="mt-6">
              <div className="w-16 h-16 bg-system-success-green bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-system-success-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-h4 font-semibold text-neutral-950">
                Email envoyé !
              </h2>
              <p className="mt-2 text-body-s text-neutral-600">
                Nous avons envoyé un lien de réinitialisation à <strong>{formData.email}</strong>
              </p>
              <p className="mt-2 text-body-s text-neutral-600">
                Vérifiez votre boîte de réception et cliquez sur le lien pour réinitialiser votre mot de passe.
              </p>
            </div>
          </div>

          <Card variant="outlined" padding="lg">
            <CardContent>
              <div className="text-center space-y-4">
                <p className="text-sm text-neutral-600">
                  Vous n'avez pas reçu l'email ? Vérifiez votre dossier spam ou
                </p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({ email: '' });
                  }}
                >
                  Renvoyer l'email
                </Button>
                <div className="pt-4 border-t border-neutral-200">
                  <Link
                    href="/auth/login"
                    className="text-sm font-medium text-brand-main-orange hover:text-brand-dark-orange transition-colors"
                  >
                    ← Retour à la connexion
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <LogoWithText size="lg" />
          <h2 className="mt-6 text-h4 font-semibold text-neutral-950">
            Mot de passe oublié
          </h2>
          <p className="mt-2 text-body-s text-neutral-600">
            Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
          </p>
        </div>

        {/* Formulaire */}
        <Card variant="outlined" padding="lg">
          <CardContent>
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Message d'erreur */}
              {error && (
                <div className="bg-system-error-red bg-opacity-10 border border-system-error-red border-opacity-30 rounded-lg p-3">
                  <p className="text-sm text-system-error-red text-center">{error}</p>
                </div>
              )}

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-950 mb-2">
                  Adresse email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  error={errors.email}
                />
              </div>

              {/* Bouton d'envoi */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? 'Envoi en cours...' : 'Envoyer le lien de réinitialisation'}
              </Button>
            </form>

            {/* Retour à la connexion */}
            <div className="mt-6 text-center">
              <Link
                href="/auth/login"
                className="text-sm font-medium text-brand-main-orange hover:text-brand-dark-orange transition-colors"
              >
                ← Retour à la connexion
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function ForgotPasswordPage() {
  return (
    <ProtectedRoute requireAuth={false}>
      <ForgotPasswordPageContent />
    </ProtectedRoute>
  );
}
