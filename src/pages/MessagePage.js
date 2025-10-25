import React, { useEffect, useRef, useState } from "react";
import {
  Navbar,
  Page,
  Messages,
  MessagesTitle,
  Message,
  Messagebar,
  Link,
  f7ready,
  useStore,
  f7,
} from "framework7-react";

export default ({ id }) => {
  const [typingMessage, setTypingMessage] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [messagesData, setMessagesData] = useState([
    // {
    //   type: "sent",
    //   text: "How are you?",
    // },
    // {
    //   name: "ChatGPT",
    //   type: "received",
    //   text: "Hi, I am good!",
    // },
  ]);

  const messages = useStore("messages");

  const model = useStore("model");
  const contextLength = useStore("contextLength");
  const temperature = useStore("temperature");

  useEffect(() => {
    if (messages.length > 0) {
      const history = messages.filter((message) => {
        return message.conversationId === id;
      });

      setMessagesData(history);
    }
  }, [messages]);

  useEffect(() => {
    f7ready(() => {
      //
    });
  }, []);

  const isFirstMessage = (message, index) => {
    const previousMessage = messagesData[index - 1];
    if (message.isTitle) return false;
    if (
      !previousMessage ||
      previousMessage.type !== message.type ||
      previousMessage.name !== message.name
    )
      return true;
    return false;
  };

  const isLastMessage = (message, index) => {
    const nextMessage = messagesData[index + 1];
    if (message.isTitle) return false;
    if (
      !nextMessage ||
      nextMessage.type !== message.type ||
      nextMessage.name !== message.name
    )
      return true;
    return false;
  };

  const isTailMessage = (message, index) => {
    const nextMessage = messagesData[index + 1];
    if (message.isTitle) return false;
    if (
      !nextMessage ||
      nextMessage.type !== message.type ||
      nextMessage.name !== message.name
    )
      return true;
    return false;
  };

  const sendMessage = async () => {
    const text = messageText.replace(/\n/g, "<br>").trim();
    const messagesToSend = [...messagesData];

    if (text.length > 0) {
      messagesToSend.push({
        type: "sent",
        text,
      });
    }

    if (messagesToSend.length === 0) {
      return;
    }

    setMessagesData(() => {
      return messagesToSend;
    });
    setMessageText("");
    setTypingMessage(true);

    // Add to store (my message)
    f7.store.dispatch("addMessage", {
      conversationId: id,
      type: "sent",
      text: text,
    });

    // Make API request to OpenRouter
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "post",
        headers: {
          "Content-type": "application/json",
          Authorization: `Bearer ${process.env.REACT_APP_LLM_API_KEY}`,
        },
        body: JSON.stringify({
          model: model,
          // messages: [{ role: "user", content: "Hi, my name is Steven" }],
          messages: messagesToSend
            .map((message) => {
              // data structure transformation
              // {type: 'sent|received', text: 'contet'} -> {role: 'user|assistant', content: 'content'}
              return {
                role: message.type === "sent" ? "user" : "assistant",
                content: message.text,
              };
            })
            .slice(contextLength * -1),
          temperature: temperature,
        }),
      }
    );

    const data = await response.json();

    const botReply = data.choices[0].message.content;

    setMessagesData((prevMessages) => {
      return [
        ...prevMessages,
        {
          type: "received",
          text: botReply,
        },
      ];
    });

    // Add to store (AI's message)
    f7.store.dispatch("addMessage", {
      conversationId: id,
      type: "received",
      text: botReply,
    });

    setTypingMessage(false);
  };

  return (
    <Page>
      <Navbar title={`#${id}`} backLink="Back">
        <Link href="/settings" slot="right">
          Setting
        </Link>
      </Navbar>

      <Messagebar
        value={messageText}
        onInput={(e) => setMessageText(e.target.value)}
        placeholder={`Using ${model}`}
      >
        <Link slot="inner-end" onClick={sendMessage}>
          Send
        </Link>
      </Messagebar>

      <Messages>
        <MessagesTitle>
          Context Length: {contextLength}, Temperature: {temperature}
        </MessagesTitle>

        {messagesData.map((message, index) => (
          <Message
            key={index}
            type={message.type}
            name={message.name}
            first={isFirstMessage(message, index)}
            last={isLastMessage(message, index)}
            tail={isTailMessage(message, index)}
          >
            {message.text}
          </Message>
        ))}
        {typingMessage && (
          <Message
            type="received"
            typing={true}
            first={true}
            last={true}
            tail={true}
            header={`ChatGPT is typing`}
          />
        )}
      </Messages>
    </Page>
  );
};
