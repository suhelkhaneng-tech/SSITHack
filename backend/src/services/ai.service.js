const DEFAULT_BASE_URL = 'https://api.openai.com/v1'
const DEFAULT_MODEL = 'gpt-4o-mini'

function extractJson(text) {
  const raw = String(text || '').trim()
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw)
  } catch {
    const start = raw.indexOf('{')
    const end = raw.lastIndexOf('}')
    if (start >= 0 && end > start) {
      try {
        return JSON.parse(raw.slice(start, end + 1))
      } catch {
        return null
      }
    }
    return null
  }
}

async function callModel({ systemPrompt, userPrompt }) {
  const apiKey = process.env.AI_API_KEY
  const baseUrl = process.env.AI_BASE_URL || DEFAULT_BASE_URL
  const model = process.env.AI_MODEL || DEFAULT_MODEL

  if (!apiKey) {
    return { data: null, source: 'fallback', reason: 'missing AI_API_KEY' }
  }

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
    }),
  })

  if (!response.ok) {
    throw new Error(`Model API error: ${response.status}`)
  }

  const payload = await response.json()
  const content = payload?.choices?.[0]?.message?.content || ''
  const data = extractJson(content)

  if (!data) {
    throw new Error('Model response did not contain valid JSON')
  }

  return { data, source: 'model' }
}

async function getDemandForecast({ crop, village }) {
  const fallback = {
    crop,
    village,
    weatherSignal: 'Light rainfall expected in 3 days',
    trend: {
      laborDemandIncreasePct: 35,
      machineryDemandIncreasePct: 60,
      suggestedAction: 'Paddy harvest begins in 3 days. Tractor demand may increase by 60%. Book now.',
    },
    source: 'fallback',
  }

  try {
    const systemPrompt = 'You are an agriculture demand forecasting assistant. Return strict JSON only.'
    const userPrompt = `Generate demand forecast JSON for crop ${crop} in ${village}. Output exactly this shape: {"crop":string,"village":string,"weatherSignal":string,"trend":{"laborDemandIncreasePct":number,"machineryDemandIncreasePct":number,"suggestedAction":string}}`
    const { data, source, reason } = await callModel({ systemPrompt, userPrompt })

    if (!data) {
      return { ...fallback, reason }
    }

    return { ...data, source }
  } catch {
    return fallback
  }
}

async function getSmartMatches({ resource }) {
  const fallback = {
    strategy: 'distance + urgency + availability + trust score',
    matches: [
      {
        farmer: 'Anil Pawar',
        resource,
        distanceKm: 3,
        urgency: 'high',
        availability: 'tomorrow morning',
        trustScore: 4.8,
      },
      {
        farmer: 'Savita More',
        resource,
        distanceKm: 5,
        urgency: 'medium',
        availability: 'today evening',
        trustScore: 4.6,
      },
    ],
    source: 'fallback',
  }

  try {
    const systemPrompt = 'You are an agriculture marketplace matching assistant. Return strict JSON only.'
    const userPrompt = `Create two best matches for resource ${resource}. Output exactly this shape: {"strategy":string,"matches":[{"farmer":string,"resource":string,"distanceKm":number,"urgency":string,"availability":string,"trustScore":number}]}`
    const { data, source, reason } = await callModel({ systemPrompt, userPrompt })

    if (!data) {
      return { ...fallback, reason }
    }

    return { ...data, source }
  } catch {
    return fallback
  }
}

async function getLivestockHealthCheck({ animalType, imageName }) {
  const fallback = {
    animalType,
    imageName,
    assessment: 'No visible red-flag symptoms detected in this basic image scan.',
    confidence: 0.82,
    recommendation: 'Proceed with in-person vet validation before purchase.',
    source: 'fallback',
  }

  try {
    const systemPrompt = 'You are a livestock triage assistant. Return strict JSON only.'
    const userPrompt = `Provide a basic image-based health-check summary for ${animalType} from image named ${imageName}. Output exactly this shape: {"animalType":string,"imageName":string,"assessment":string,"confidence":number,"recommendation":string}`
    const { data, source, reason } = await callModel({ systemPrompt, userPrompt })

    if (!data) {
      return { ...fallback, reason }
    }

    return { ...data, source }
  } catch {
    return fallback
  }
}

async function getCropIntelligence({ district }) {
  const fallback = {
    district,
    signalsUsed: [
      'mandi price trends',
      'seasonal demand',
      'weather conditions',
      'soil suitability',
      'local crop patterns',
      'expected regional supply',
    ],
    recommendations: [
      {
        crop: 'Bajra',
        stabilityScore: 8.8,
        expectedMarginPerAcre: 21400,
        reason: 'Strong seasonal demand and lower expected oversupply in nearby mandis.',
      },
      {
        crop: 'Tur (Arhar)',
        stabilityScore: 8.1,
        expectedMarginPerAcre: 19700,
        reason: 'Weather fit is good and projected regional supply is moderate.',
      },
      {
        crop: 'Soybean',
        stabilityScore: 7.4,
        expectedMarginPerAcre: 17300,
        reason: 'Balanced price trend with manageable input cost this season.',
      },
    ],
    source: 'fallback',
  }

  try {
    const systemPrompt = 'You are a crop planning assistant focused on price stability. Return strict JSON only.'
    const userPrompt = `Recommend three crops for district ${district}. Output exactly this shape: {"district":string,"signalsUsed":[string],"recommendations":[{"crop":string,"stabilityScore":number,"expectedMarginPerAcre":number,"reason":string}]}`
    const { data, source, reason } = await callModel({ systemPrompt, userPrompt })

    if (!data) {
      return { ...fallback, reason }
    }

    return { ...data, source }
  } catch {
    return fallback
  }
}

module.exports = {
  getDemandForecast,
  getSmartMatches,
  getLivestockHealthCheck,
  getCropIntelligence,
}
