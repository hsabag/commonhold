#!/bin/bash

# Configuration deployment script
# Usage: ./deploy-config.sh [development|staging|production]

ENVIRONMENT=${1:-development}
CONFIG_DIR="./public"
SOURCE_CONFIG="$CONFIG_DIR/config.$ENVIRONMENT.json"
TARGET_CONFIG="$CONFIG_DIR/config.json"

echo "Deploying configuration for environment: $ENVIRONMENT"

if [ -f "$SOURCE_CONFIG" ]; then
    cp "$SOURCE_CONFIG" "$TARGET_CONFIG"
    echo "✅ Successfully deployed $SOURCE_CONFIG to $TARGET_CONFIG"
    
    # Display the configuration that was deployed
    echo "📋 Deployed configuration:"
    cat "$TARGET_CONFIG" | jq .
else
    echo "❌ Configuration file $SOURCE_CONFIG not found!"
    echo "Available configurations:"
    ls -la "$CONFIG_DIR"/config.*.json 2>/dev/null || echo "No configuration files found"
    exit 1
fi