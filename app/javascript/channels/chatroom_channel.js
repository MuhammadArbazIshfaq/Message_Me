import consumer from "channels/consumer";

consumer.subscriptions.create("ChatroomChannel", {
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
      messagesFeed.scrollTop = messagesFeed.scrollHeight;
    }
    scroll_bottom();
    // Clear the message input after successful broadcast
    // Removed - let AJAX handle input clearing to avoid clearing on other users' messages
  },
});
