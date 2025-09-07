

const getAiResponse = async (message) => {
    console.log("get ai response is called")
    const apiKey = process.env.MODEL_API_KEY
    try {
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "HTTP-Referer": "http://localhost:8383",  // or your site URL
                "X-Title": "My Test App",
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                "model": "deepseek/deepseek-chat-v3.1:free",
                "messages": [
                    {
                        "role": "system",
                        "content": "Always respond in English, regardless of the user's input language."
                    },
                    {
                        "role": "user",
                        "content": message
                    }
                ]
            })
        });

        if (!res.ok) {
            throw new Error(`http error, status is ${res.status}`)
        }

        const data = await res.json()
        const aiResponse = data.choices[0].message.content
        return aiResponse

    } catch (error) {
        console.log(`error is `, error)
        return null
    }


}

export default getAiResponse