class SessionsController < ApplicationController
  before_action :logged_in_redirect, only: [ :new, :create ]
  def new
    # Render the login form
  end

  def create
      user = User.find_by(username: params[:session][:username])
      if user && user.authenticate(params[:session][:password])
        session[:user_id] = user.id
        flash[:success] = "Logged in successfully"
        redirect_to root_path
      else
        flash.now[:error] = "Invalid username or password. Please try again."
        puts "DEBUG: Authentication failed, rendering new"
        render :new, status: :unprocessable_entity
      end
  end

  def destroy
    session[:user_id] = nil
    flash[:success] = "Logged out successfully"
    redirect_to login_path
  end

  private

  def session_params
    params.require(:session).permit(:username, :password)
  end
  def logged_in_redirect
    if logged_in?
      flash[:error] = "You are already logged in"
      redirect_to root_path
    end
  end
end
