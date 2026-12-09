#!/bin/bash
cd node_modules/cordova-plugin-fcm-with-dependecy-updated/scripts 2>/dev/null || exit 0
node install_ionic_dependencies.js ionic 2>/dev/null || true
node install_ionic_dependencies.js ionic/ngx 2>/dev/null || true
node install_ionic_dependencies.js ionic/v4 2>/dev/null || true
