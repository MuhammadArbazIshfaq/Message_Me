class User < ApplicationRecord
  validates :username, presence: true, length: {minimum: 3, maximum: 15}, uniqueness: true
  validates :password, presence: true, length: {minimum: 6}
  has_many :messages
  has_secure_password
end
