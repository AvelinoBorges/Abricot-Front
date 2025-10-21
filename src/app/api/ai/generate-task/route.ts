import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { description, projectContext } = await request.json();
    // Validar input
    if (!description || description.trim().length === 0) {
      return NextResponse.json(
        { success: false, message: 'Description is required' },
        { status: 400 }
      );
    }

    // Chave API do Mistral (deve estar em .env.local)
    const MISTRAL_API_KEY = process.env.MISTRAL_API_KEY;

    if (!MISTRAL_API_KEY) {
      return NextResponse.json(
        { success: false, message: 'API key not configured' },
        { status: 500 }
      );
    }

    // Prompt otimizado para gerar tarefas estruturadas
    const systemPrompt = `Tu es un assistant IA spécialisé dans la création de tâches de projet.
Ta mission est de générer des tâches bien structurées à partir d'une description.

RÈGLES IMPORTANTES:
1. Retourne UNIQUEMENT un objet JSON valide, sans texte avant ou après
2. Format obligatoire: {"title": "...", "description": "...", "priority": "...", "estimatedDuration": "..."}
3. Le titre doit être concis (max 60 caractères)
4. La description doit être détaillée et actionable
5. Priority doit être: "low", "medium" ou "high"
6. estimatedDuration doit être réaliste (ex: "2h", "1 jour", "3 jours")
7. Écris en français
8. Sois précis et professionnel

Contexte du projet: ${projectContext || 'Projet de gestion'}`;

    const userPrompt = `Crée une tâche de projet basée sur cette description:

"${description}"

Retourne UNIQUEMENT le JSON, rien d'autre.`;
    // Appel à Mistral AI
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${MISTRAL_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'mistral-small-latest', // Rapide et économique
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: userPrompt
          }
        ],
        temperature: 0.7,
        max_tokens: 500,
        response_format: { type: 'json_object' } // Force JSON output
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      // Gestion des erreurs spécifiques
      if (response.status === 401) {
        return NextResponse.json(
          { success: false, message: 'Clé API invalide' },
          { status: 500 }
        );
      }
      if (response.status === 429) {
        return NextResponse.json(
          { success: false, message: 'Quota API dépassé. Réessayez plus tard.' },
          { status: 429 }
        );
      }
      
      return NextResponse.json(
        { success: false, message: 'Erreur lors de l\'appel à l\'API IA' },
        { status: 500 }
      );
    }

    const data = await response.json();
    // Extraire le contenu de la réponse
    const content = data.choices[0]?.message?.content;

    if (!content) {
      return NextResponse.json(
        { success: false, message: 'Réponse IA invalide' },
        { status: 500 }
      );
    }
    // Parser le JSON
    let taskData;
    try {
      // Extraire JSON si enveloppé dans du texte
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : content;
      taskData = JSON.parse(jsonString);
    } catch (parseError) {
      return NextResponse.json(
        { success: false, message: 'Format de réponse IA invalide' },
        { status: 500 }
      );
    }

    // Valider les champs requis
    if (!taskData.title || !taskData.description) {
      return NextResponse.json(
        { success: false, message: 'Données de tâche incomplètes' },
        { status: 500 }
      );
    }

    // Normaliser les données
    const normalizedTask = {
      title: taskData.title.substring(0, 100), // Limiter longueur
      description: taskData.description,
      priority: taskData.priority || 'medium',
      estimatedDuration: taskData.estimatedDuration || 'À définir',
    };
    return NextResponse.json({
      success: true,
      task: normalizedTask
    });

  } catch (error: any) {
    return NextResponse.json(
      { 
        success: false, 
        message: error.message || 'Erreur serveur interne' 
      },
      { status: 500 }
    );
  }
}
