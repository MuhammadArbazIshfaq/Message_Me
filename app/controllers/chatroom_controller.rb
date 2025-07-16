class ChatroomController < ApplicationController
  before_action :require_user
  def index
    @message = Message.new

    @messages = Message.all
  end

  # def create
  #   @message = Message.new(message_params)
  #   if @message.save
  #     redirect_to root_path, notice: "Message sent successfully."
  #   else
  #     redirect_to root_path, alert: "Error sending message."
  #   end
  # end

  private

  def message_params
    params.require(:message).permit(:body, :user_id)
  end
end
