import { useRef, useEffect } from 'react'
import { ChatMessage } from './ChatMessage';
import './ChatMessages.css';

export function ChatMessages({ 
        chatMessages }) {
         const chatMessagesRef = useRef(null);

        useEffect(() => {          //React will run this fn -after component is created and everytime it's  updated
         const conatinerElem = chatMessagesRef.current;
         if(conatinerElem) {
          conatinerElem.scrollTop = conatinerElem.scrollHeight;
         }
        }, [chatMessages])

        // function sendMessage() {
        //   setChatMessages([
        //     ...chatMessages,
        //     {
        //       message: 'test',
        //       sender: 'user',
        //       id: crypto.randomUUID()
        //     }
        //   ]);
        // }

        //   function sendMessage() {
        //     chatMessages.push({
        //       message: 'test',
        //       sender: 'user',
        //       id: crypto.randomUUID()
        //   });

        //   console.log(chatMessages);
        // }

        return (
          <div className="chat-messages-container"
            ref={chatMessagesRef} >
          {chatMessages.map((chatMessage) => {
                  return (
                    <ChatMessage 
                      message={chatMessage.message}  // All above values of function Appis stored here and can also change it's value
                      sender={chatMessage.sender}
                      key={chatMessage.id}
                    />
                  );
                })}
            </div>
          )
      }

export default ChatMessages;