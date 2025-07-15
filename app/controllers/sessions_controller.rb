class SessionsController < ApplicationController
  def new
    # Render the login form
  end

  def create
    # Handle user login logic
    # If successful, redirect to chatroom; otherwise, render login form with error
  end

  def destroy
    # Handle user logout logic
    # Redirect to login page after logout
  end

  private

  def session_params
    # params.require(:session).permit(:email, :password)
  end
end
