import React, { forwardRef, useEffect, useRef } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import styles from './OSMMap.styles';

const OSMMap = forwardRef(function OSMMap(props, ref) {
  const { markers = [], initialCenter, zoom = 12, onMarkerPress } = props;
  const center = initialCenter || { lat: 10.8231, lng: 106.6297 };
  const webviewRef = useRef(null);
  const ready = useRef(false);

  useEffect(() => {
    if (ref) {
      ref.current = {
        flyTo: function(lat, lng, z) {
          webviewRef.current && webviewRef.current.injectJavaScript(
            'map.flyTo([' + lat + ',' + lng + '],' + (z || 14) + ');true;'
          );
        },
        locateUser: function() {
          webviewRef.current && webviewRef.current.injectJavaScript(
            'locateUser();true;'
          );
        },
        setUserLocation: function(lat, lng) {
          webviewRef.current && webviewRef.current.injectJavaScript(
            'setUserLocation(' + lat + ',' + lng + ');true;'
          );
        },
      };
    }
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    webviewRef.current && webviewRef.current.injectJavaScript(
      'updateMarkers(' + JSON.stringify(markers) + ');true;'
    );
  }, [markers]);

  var markersJson = JSON.stringify(markers);
  var lat = center.lat;
  var lng = center.lng;

  var html = '<!DOCTYPE html><html><head>'
    + '<meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0">'
    + '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>'
    + '<link rel="stylesheet" href="https://unpkg.com/leaflet-control-geocoder@2.4.0/dist/Control.Geocoder.css"/>'
    + '<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>'
    + '<script src="https://unpkg.com/leaflet-control-geocoder@2.4.0/dist/Control.Geocoder.js"></script>'
    + '<style>'
    + '* { margin:0; padding:0; box-sizing:border-box; }'
    + '#map { width:100vw; height:100vh; }'
    + '.leaflet-control-geocoder { border-radius:20px !important; box-shadow:0 2px 8px rgba(0,0,0,0.2) !important; }'
    + '.leaflet-control-geocoder-form input { border-radius:20px !important; font-size:15px !important; padding:6px 12px !important; width:220px !important; }'
    + '.leaflet-control-geocoder-alternatives { border-radius:12px !important; margin-top:4px !important; }'
    + '.leaflet-control-geocoder-alternatives li a { padding:8px 12px !important; font-size:13px !important; }'
    + '.leaflet-control-attribution { display:none !important; }'
    + '.custom-user-marker { background: transparent; border: none; }'
    + '.user-location-dot { width: 22px; height: 22px; background-color: #007AFF; border: 3px solid white; border-radius: 50%; box-shadow: 0 0 6px rgba(0,0,0,0.4); position: relative; }'
    + '.user-location-dot::before { content: ""; position: absolute; top: -14px; left: -14px; right: -14px; bottom: -14px; border-radius: 50%; background: rgba(0, 122, 255, 0.3); animation: pulse 2s infinite; }'
    + '@keyframes pulse { 0% { transform: scale(0.5); opacity: 1; } 100% { transform: scale(1.2); opacity: 0; } }'
    + '</style>'
    + '</head><body><div id="map"></div><script>'

    + 'var map = L.map("map",{zoomControl:false,attributionControl:false}).setView([' + lat + ',' + lng + '],' + zoom + ');'

    + 'L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19}).addTo(map);'

    + 'var layer = L.layerGroup().addTo(map);'
    + 'var userMarker = null;'
    + 'var userIcon = L.divIcon({ className: "custom-user-marker", html: "<div class=\\"user-location-dot\\"></div>", iconSize: [22,22], iconAnchor: [11,11] });'
    + 'function locateUser(){'
    +   'map.locate({ setView:true, maxZoom:16, enableHighAccuracy:true });'
    + '}'
    + 'function setUserLocation(lat,lng){'
    +   'var ll = [lat,lng];'
    +   'if (userMarker) { userMarker.setLatLng(ll); }'
    +   'else { userMarker = L.marker(ll, { icon: userIcon }).addTo(map); }'
    +   'map.flyTo(ll, 16);'
    + '}'
    + 'map.on("locationfound", function(e){'
    +   'if (userMarker) { userMarker.setLatLng(e.latlng); }'
    +   'else { userMarker = L.marker(e.latlng, { icon: userIcon }).addTo(map); }'
    +   'window.ReactNativeWebView.postMessage(JSON.stringify({ type:"LOCATION_FOUND", payload:{ lat:e.latlng.lat, lng:e.latlng.lng } }));'
    + '});'
    + 'map.on("locationerror", function(e){'
    +   'window.ReactNativeWebView.postMessage(JSON.stringify({ type:"LOCATION_ERROR", payload:{ message:e.message } }));'
    + '});'

    + 'function updateMarkers(data){'
    +   'layer.clearLayers();'
    +   'data.forEach(function(p){'
    +     'var m = L.marker([p.lat,p.lng]).addTo(layer);'
    +     'm.bindPopup("<b>"+(p.title||"")+"</b>"+(p.description?"<br>"+p.description:""));'
    +     'm.on("click",function(){'
    +       'window.ReactNativeWebView.postMessage(JSON.stringify({type:"MARKER_PRESS",payload:p}));'
    +     '});'
    +   '});'
    + '}'

    + 'updateMarkers(' + markersJson + ');'
    + '</sc' + 'ript></body></html>';

  function handleMessage(event) {
    try {
      var msg = JSON.parse(event.nativeEvent.data);
      if (msg.type === 'MARKER_PRESS' && onMarkerPress) {
        onMarkerPress(msg.payload);
      }
    } catch (e) {}
  }

  function handleLoad() {
    ready.current = true;
  }

  return (
    <View style={styles.container}>
      <WebView
        ref={webviewRef}
        source={{ html: html }}
        style={styles.map}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        geolocationEnabled={true}
        onMessage={handleMessage}
        onLoad={handleLoad}
      />
    </View>
  );
});

export default OSMMap;

