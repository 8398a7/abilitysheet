redis_params = { url: ENV['REDIS_URL'] }

Sidekiq.configure_server do |config|
  config.redis = redis_params
end

Sidekiq.configure_client do |config|
  config.redis = redis_params
end

Sidekiq.default_job_options = { retry: 0 }

Sidekiq::Cron::Job.destroy('sync_sheets') if Sidekiq.server?
