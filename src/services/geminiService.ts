import { GoogleGenAI } from "@google/genai";
import { ForexResponse, BankCode, CurrencyCode } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_ID = "gemini-2.5-flash";

const extractJSON = (text: string): any => {
  try {
    return JSON.parse(text);
  } catch (e) {
    const match = text.match(/```json\s*([\s\S]*?)\s*```/) || text.match(/```\s*([\s\S]*?)\s*```/);
    if (match) {
      try {
        return JSON.parse(match[1]);
      } catch (e2) {
        throw new Error("Invalid JSON format received from Gemini");
      }
    }
    const objectMatch = text.match(/\{[\s\S]*\}/);
    if (objectMatch) {
       try {
        return JSON.parse(objectMatch[0]);
      } catch (e3) {
         throw new Error("Could not locate valid JSON object");
      }
    }
    throw new Error("No JSON found in response");
  }
};

export const fetchForexRates = async (dateStr: string): Promise<ForexResponse> => {
  const isToday = new Date().toISOString().split('T')[0] === dateStr;
  const displayDate = new Date(dateStr).toLocaleDateString('vi-VN');

  let prompt = \`
    You are a precise financial data aggregator API for Vietnam.
    Task: Provide exchange rates and gold prices for the following entities: Vietcombank (VCB), ACB, MB Bank (MB), and MSB.
    Items to fetch: 1. USD, 2. EUR, 3. GBP, 4. GOLD_VN (Vàng SJC), 5. GOLD_WORLD.
    Date Context: \${isToday ? "Get the LATEST REAL-TIME available rates for today." : \`Get the historical rates for \${displayDate}.\`}
    Instructions:
    - USD, EUR, GBP: 'buyCash', 'buyTransfer', 'sell'.
    - GOLD_VN: SJC Gold price in VND per tael. 'buyCash'=Buy, 'sell'=Sell, 'buyTransfer'=0.
    - GOLD_WORLD: World Spot Gold in USD/oz. 'buyCash' & 'sell' = spot price.
    Return strict JSON.
  \`;

  const tools = [];
  if (isToday) {
    tools.push({ googleSearch: {} });
  }

  try {
    const response = await ai.models.generateContent({
      model: MODEL_ID,
      contents: prompt,
      config: {
        tools: tools,
        temperature: 0.1,
        responseMimeType: "application/json"
      },
    });

    const text = response.text || "";
    const data = extractJSON(text);
    
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const groundingUrls: string[] = [];
    if (groundingChunks) {
        groundingChunks.forEach((chunk: any) => {
            if (chunk.web?.uri) {
                groundingUrls.push(chunk.web.uri);
            }
        });
    }

    return { ...data, groundingUrls: [...new Set(groundingUrls)] };
  } catch (error) {
    console.error("Error fetching rates:", error);
    return generateMockData(dateStr);
  }
};

const generateMockData = (dateStr: string): ForexResponse => {
  const banks = [BankCode.VCB, BankCode.ACB, BankCode.MB, BankCode.MSB];
  const currencies = [CurrencyCode.USD, CurrencyCode.EUR, CurrencyCode.GBP, CurrencyCode.GOLD_VN, CurrencyCode.GOLD_WORLD];
  return {
    date: dateStr,
    banks: banks.map(code => ({
      code,
      name: code === 'MB' ? 'MB Bank' : code === 'VCB' ? 'Vietcombank' : code,
      color: '#000',
      lastUpdated: \`\${new Date().getHours()}:\${new Date().getMinutes()} \${dateStr}\`,
      rates: currencies.map(curr => {
        let base = 25000;
        let spread = 400;
        if (curr === 'EUR') base = 27000;
        if (curr === 'GBP') base = 31000;
        if (curr === 'GOLD_VN') { base = 82000000; spread = 2000000; }
        if (curr === 'GOLD_WORLD') { base = 2400; spread = 10; }
        const variation = Math.random() * (base * 0.01);
        return {
          currency: curr,
          buyCash: Math.floor(base - variation),
          buyTransfer: curr.includes('GOLD') ? 0 : Math.floor(base - variation + 10),
          sell: Math.floor(base + variation + spread)
        };
      })
    }))
  };
};
