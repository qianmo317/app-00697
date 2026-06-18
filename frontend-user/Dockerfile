# Use Nginx Alpine for a lightweight, functional static web server
# Supports multi-architecture (ARM/x86) automatically via official images
FROM nginx:alpine

# Copy static assets to Nginx html directory
COPY src /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
