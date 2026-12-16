# frozen_string_literal: true

source 'https://rubygems.org'
git_source(:github) { |repo| "https://github.com/#{repo}.git" }

# a,b,c,d,e,f,g {{{
gem 'bootsnap', require: false
gem 'coffee-rails'
gem 'devise'
gem 'draper'
# }}}
# h,i,j,k,l,m,n {{{
gem 'kaminari'
gem 'mini_magick', '~> 5.1'
gem 'nokogiri'
# }}}
# o,p,q,r,s,t,u {{{
gem 'oauth2', '~> 2.0', '>= 2.0.22'
gem 'omniauth-google-oauth2'
gem 'omniauth-rails_csrf_protection'
gem 'ostruct', require: false
gem 'pg'
gem 'puma', '~> 8.0', '>= 8.2.0'
gem 'rack-cors', require: 'rack/cors'
gem 'rails', '~> 8.1.4', '>= 8.1.4.1'
gem 'ransack', '~> 6.0'
gem 'react-rails'
gem 'redis', '~> 6.0'
gem 'rolify'
gem 'sentry-rails', '~> 7.0'
gem 'sentry-ruby', '~> 7.0'
gem 'sentry-sidekiq', '~> 7.0'
gem 'sidekiq', '~> 8.0', '>= 8.1.8'
gem 'sidekiq-cron', '~> 2.4'
gem 'sidekiq-prometheus-exporter'
gem 'sidekiq-history'
gem 'slim-rails'
gem 'ts_routes'
gem 'turbolinks'
# }}}
# v,w,x,y,z {{{
gem 'shakapacker', '10.3.2'
gem 'sprockets-rails'
# }}}

group :development do
  gem 'annotaterb', '~> 4.26'
  gem 'bullet'
  gem 'rack-dev-mark'
  gem 'rails-erd'
  gem 'spring'
  gem 'listen'
  gem 'web-console'
end

group :test do
  # Use the released gem again once it includes the Chrome 158 session reset fix.
  gem 'capybara', github: 'teamcapybara/capybara', ref: '2171fc39b83c8711bd7d9db84785e729f4c5f466'
  gem 'factory_bot_rails'
  gem 'json_expressions'
  gem 'rails-controller-testing'
  gem 'rspec-its'
  gem 'rspec-rails', '~> 8.0'
  gem 'rspec-retry'
  gem 'rspec_junit_formatter'
  gem 'rubocop'
  gem 'selenium-webdriver'
  gem 'simplecov'
  gem 'spring-commands-rspec'
end

group :development, :test do
  gem 'byebug'
end
