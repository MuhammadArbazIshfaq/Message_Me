import consumer from "channels/consumer";

const chatroomChannel = consumer.subscriptions.create("ChatroomChannel", {
  connected() {
    // Called when the subscription is ready for use on the server
    console.log("Connected to ChatroomChannel");
  },

  disconnected() {
    // Called when the subscription has been terminated by the server
    console.log("Disconnected from ChatroomChannel");
  },

  received(data) {
    // Called when there's incoming data on the websocket for this channel
    console.log("Received data:", data);

    // Add the new message to the feed
    const messagesFeed = document.querySelector(".ui.feed");
    if (messagesFeed && data.message) {
      messagesFeed.insertAdjacentHTML("beforeend", data.message);

      // Scroll to the bottom to show the new message
      const messageFeedContainer = document.querySelector("#message-feed");
      if (messageFeedContainer) {
        messageFeedContainer.scrollTop = messageFeedContainer.scrollHeight;
      }
    }
  },

  sendMessage(body) {
    // Get user ID from session or data attribute
    const userId = document.querySelector("[data-user-id]")?.dataset.userId;

    console.log("DEBUG: sendMessage called with body:", body);
    console.log("DEBUG: Found userId:", userId);

    if (userId && body.trim()) {
      console.log("DEBUG: Performing send_message action");
      this.perform("send_message", {
        body: body,
        user_id: userId,
      });
    } else {
      console.log("DEBUG: Missing userId or empty body");
    }
  },
});

// Set up message sending when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  console.log("DEBUG: DOM loaded, setting up event listeners");

  const sendButton = document.getElementById("send-button");
  const messageInput = document.getElementById("message-input");

  console.log("DEBUG: Found sendButton:", sendButton);
  console.log("DEBUG: Found messageInput:", messageInput);

  if (sendButton && messageInput) {
    // Handle button click
    sendButton.addEventListener("click", () => {
      console.log("DEBUG: Send button clicked");
      handleSendMessage();
    });

    // Handle Enter key press
    messageInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        console.log("DEBUG: Enter key pressed");
        handleSendMessage();
      }
    });
  }

  function handleSendMessage() {
    console.log("DEBUG: handleSendMessage called");
    console.log("DEBUG: Input value:", messageInput?.value);

    if (messageInput && messageInput.value.trim()) {
      chatroomChannel.sendMessage(messageInput.value);
      messageInput.value = ""; // Clear input
    } else {
      console.log("DEBUG: No input value or input element not found");
    }
  }
});
