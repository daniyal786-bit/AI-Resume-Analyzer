import os

from dotenv import load_dotenv
from langchain_groq import ChatGroq

from app.prompt import PROMPT

load_dotenv()

llm = ChatGroq(
    model="llama-3.3-70b-versatile",
    api_key=os.getenv("GROQ_API_KEY")
)

def analyze_resume(text):

    prompt = PROMPT.format(text=text)

    response = llm.invoke(prompt)

    return response.content