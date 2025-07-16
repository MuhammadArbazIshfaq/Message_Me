class MessagesController < ApplicationController
  before_action :require_user

  def create
    @message = current_user.messages.build(message_params)

    if @message.save
      puts "DEBUG: Message saved, attempting broadcast..."
      
      # Broadcast the complete message data to the chatroom channel
      broadcast_data = {
        message: render_message_html(@message),
        message_data: {
          id: @message.id,
          body: @message.body,
          username: @message.user.username,
          created_at: @message.created_at
        }
      }
      
      puts "DEBUG: Broadcasting data: #{broadcast_data.inspect}"
      ActionCable.server.broadcast "chatroom_channel", broadcast_data
      puts "DEBUG: Broadcast completed"
      
      # Don't redirect - respond with JSON for AJAX
      respond_to do |format|
        format.json { render json: { status: 'success', message: 'Message sent!' } }
        format.html { redirect_to root_path, notice: 'Message sent!' }
      end
    else
      puts "DEBUG: Message failed to save: #{@message.errors.full_messages}"
      respond_to do |format|
        format.json { render json: { status: 'error', errors: @message.errors.full_messages } }
        format.html { redirect_to root_path, alert: 'Failed to send message.' }
      end
    end
  end

  private

  def message_params
    params.require(:message).permit(:body)
  end

  def render_message_html(message)
    ApplicationController.renderer.render(
      partial: 'chatroom/message_broadcast',
      locals: { message: message }
    )
  end
end
