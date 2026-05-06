# Use the official Nginx image to serve static content
FROM nginx:stable-alpine

# Remove the default Nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy app files into the Nginx web root
COPY . /usr/share/nginx/html

# Expose port 80 and start Nginx in the foreground
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
