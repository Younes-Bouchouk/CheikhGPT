'use client';

import { useChat } from '@ai-sdk/react';
import { useEffect, useRef, useState } from 'react';
import { ChatBubbleOvalLeftEllipsisIcon } from '@heroicons/react/24/outline'

export default function Chatbot() {
  const [input, setInput] = useState('');
  const [isOpen, setIsOpen] = useState(false)
  const { messages, sendMessage } = useChat({
  });

  // Ref pour scroller vers le bas
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll auto vers le bas quand messages changent
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]); // Dépendance = messages (ou ton array de messages réel)
  
  const handleOpen = () => setIsOpen(!isOpen)
  
  return (
    <div className='fixed bottom-0 right-0 m-4'>
      <button 
        className='button border-2 bg-sky-800 rounded-full p-2 cursor-pointer hover:bg-sky-700 transition-colors duration-100 ease-in'
        onClick={handleOpen}
      >
          <ChatBubbleOvalLeftEllipsisIcon className='h-6 w-6' />
      </button>
      {
        isOpen && (
          <div className='z-10 absolute h-128 w-200 bottom-12 right-0'>
            <div className='h-full flex flex-col w-full rounded-lg bg-base-200 overflow-auto'>
              <h3 className='font-bold text-center py-2 text-lg'>Cheikh GPT</h3>
              <div className=' flex-1 h-full overflow-auto px-4 pb-12'>
                {messages.map(message => (
                  <div key={message.id} className={`chat ${message.role === 'user' ? 'chat-end' : 'chat-start'}`}>
                    
                    {message.parts.map((part, i) => {
                      switch (part.type) {
                        case 'text':
                          return <div key={`${i}`} className='chat-bubble'>{part.text}</div>
                      }
                    })}
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
              <form
                className='h- bottom-0 w-full'
                onSubmit={e => {
                  e.preventDefault();
                  sendMessage({ text: input });
                  setInput('');
                }}
              >
                <input
                  className="outline-0 dark:bg-zinc-900 bottom-0 w-full max-w-md py-2 px-3 border border-zinc-300 dark:border-zinc-800 rounded shadow-xl"
                  value={input}
                  placeholder="Posez votre question..."
                  onChange={e => setInput(e.currentTarget.value)}
                />
              </form>
            </div>
          </div>
        )
      }
    </div>
  );
}