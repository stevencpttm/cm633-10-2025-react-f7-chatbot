import {
  Navbar,
  Page,
  List,
  ListItem,
  Link,
  useStore,
  f7,
} from "framework7-react";

function ConversationPage() {
  const conversations = useStore("conversations");

  return (
    <Page>
      <Navbar title="Conversations">
        <Link
          onClick={() => {
            f7.store.dispatch("newConversation");
          }}
          slot="right"
        >
          New
        </Link>
      </Navbar>

      <List dividersIos mediaList outlineIos strongIos>
        {conversations.map((conversation) => {
          return (
            <ListItem
              link={`/conversation/${conversation.id}/`}
              key={conversation.id}
              title={`Conversation #${conversation.id}`}
              text={`Messages: ${conversation.messageCount}`}
            />
          );
        })}
      </List>
    </Page>
  );
}

export default ConversationPage;
