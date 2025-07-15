class ChatroomController < ApplicationController
  def index
    # @messages = Message.all.order(created_at: :desc)
    # @message = Message.new
  end

  def create
    # @message = Message.new(message_params)
    # if @message.save
    #   redirect_to chatroom_path, notice: "Message sent successfully."
    # else
    #   redirect_to chatroom_path, alert: "Error sending message."
    # end
  end

  private

  def message_params
    # params.require(:message).permit(:content, :user_id)
  end
end
