import { useState } from 'react'         //named export
import { ChatInput } from './components/ChatInput';          //'/src/assets/user.png'
import ChatMessages from './components/ChatMessages';        // default export
import './App.css'

function App() {
        const [chatMessages, setChatMessages] = useState([{
            message: 'hello chatbot',
            sender: 'user',
            id: 'id1'
          }, {
            message: 'Hello! How can I help you?',
            sender: 'robot',
            id: 'id2'
          }, {
            message: 'Can you get me todays date',
            sender: 'user',
            id: 'id3'
          }, {
            message: 'Today is March 15',
            sender: 'robot',
            id: 'id4'
          }
        ]);

        //const [chatMessages, setChatMessages] = array;   //shortcut for next two LOC- Array Destructuring
        // const chatMessages = array[0];
        // const setChatMessages = array[1];

        //  const chatMessageComponents = chatMessages.map((chatMessage) => {
        //           return (
        //             <ChatMessage 
        //               message={chatMessage.message}  // All above values of function Appis stored here and can also change it's value
        //               sender={chatMessage.sender}
        //             />
        //           )
        //         });
        // {chatMessageComponents} 
        // This above line of code is directly or values directly stored into jsx file w/o using any variable and storing it in variable
        // all this is used to generate a html file of data

        

        return (
          <div className="app-container">
            
          {/* {ChatInput()}  *}                 {/*  equivalent to below line */}
          
          <ChatMessages 
            chatMessages={chatMessages}
          />
          <ChatInput
            chatMessages={chatMessages}
            setChatMessages={setChatMessages}
          ></ChatInput>
            </div>
            );
          }

export default App
