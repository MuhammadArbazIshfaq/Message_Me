class ChatroomChannel < ApplicationCable::Channel
  def subscribed
     stream_from "chatroom_channel"
  end

  def unsubscribed
    # Any cleanup needed when channel is unsubscribed
  end

  def send_message(data)
    puts "DEBUG: Received send_message with data: #{data.inspect}"
    
    # Find the user
    user = User.find(data['user_id'])
    
    if user
      # Create the message
      message = user.messages.create!(body: data['body'])
      
      puts "DEBUG: Message created: #{message.inspect}"
      
      # Broadcast to all subscribers
      broadcast_data = {
        message: render_message_html(message),
        message_data: {
          id: message.id,
          body: message.body,
          username: message.user.username,
          created_at: message.created_at
        }
      }
      
      puts "DEBUG: Broadcasting to chatroom_channel: #{broadcast_data.inspect}"
      ActionCable.server.broadcast "chatroom_channel", broadcast_data
    end
  end

  private

  def render_message_html(message)
    ApplicationController.renderer.render(
      partial: 'chatroom/message_broadcast',
      locals: { message: message }
    )
  end
end
