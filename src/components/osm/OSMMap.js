import React, { forwardRef, useEffect, useRef } from 'react';
import { View } from 'react-native';
import { WebView } from 'react-native-webview';
import styles from './OSMMap.styles';

const OSMMap = forwardRef(function OSMMap(props, ref) {
  const { markers = [], initialCenter, zoom = 12, onMarkerPress, onBoundsChange } = props;
  const center = initialCenter || { lat: 10.8231, lng: 106.6297 };
  const webviewRef = useRef(null);
  const ready = useRef(false);

  useEffect(() => {
    if (ref) {
      ref.current = {
        flyTo: function (lat, lng, z) {
          webviewRef.current?.injectJavaScript(
            'map.flyTo([' + lat + ',' + lng + '],' + (z || 14) + ');true;'
          );
        },
        setUserLocation: function (lat, lng) {
          webviewRef.current?.injectJavaScript(
            'setUserLocation(' + lat + ',' + lng + ');true;'
          );
        },
        loadPins: function (pins) {
          webviewRef.current?.injectJavaScript(
            'loadPins(' + JSON.stringify(pins) + ');true;'
          );
        },
        focusPin: function (id, lat, lng) {
          webviewRef.current?.injectJavaScript(
            'focusPin("' + id + '",' + lat + ',' + lng + ');true;'
          );
        },
      };
    }
  }, []);

  useEffect(() => {
    if (!ready.current) return;
    webviewRef.current?.injectJavaScript(
      'updateMarkers(' + JSON.stringify(markers) + ');true;'
    );
  }, [markers]);

  var markersJson = JSON.stringify(markers);
  var lat = center.lat;
  var lng = center.lng;

  var html = '<!DOCTYPE html><html><head>'
    + '<meta name="viewport" content="width=device-width,initial-scale=1.0,maximum-scale=1.0">'
    + '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>'
    + '<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>'
    + '<style>'
    + '* { margin:0; padding:0; box-sizing:border-box; }'
    + '#map { width:100vw; height:100vh; }'
    + '.leaflet-control-attribution { display:none !important; }'
    + '.custom-user-marker { background: transparent; border: none; }'
    + '.user-location-dot { width: 22px; height: 22px; background-color: #007AFF; border: 3px solid white; border-radius: 50%; box-shadow: 0 0 6px rgba(0,0,0,0.4); position: relative; }'
    + '.user-location-dot::before { content: ""; position: absolute; top: -14px; left: -14px; right: -14px; bottom: -14px; border-radius: 50%; background: rgba(0,122,255,0.3); animation: pulse 2s infinite; }'
    + '@keyframes pulse { 0% { transform:scale(0.5); opacity:1; } 100% { transform:scale(1.2); opacity:0; } }'
    + '.pin-icon { background:transparent; border:none; }'
    + '.pin-marker { width:30px; height:30px; border-radius:50% 50% 50% 0; background:#e53935; position:absolute; transform:rotate(-45deg); left:50%; top:50%; margin:-30px 0 0 -15px; border:2px solid white; box-shadow:0 2px 4px rgba(0,0,0,0.3); transition:all 0.2s; }'
    + '.pin-marker::after { content:""; width:12px; height:12px; margin:7px 0 0 7px; background:white; position:absolute; border-radius:50%; }'
    + '.pin-marker.active { background:#b71c1c; transform:rotate(-45deg) scale(1.2); z-index:1000; box-shadow:0 4px 8px rgba(0,0,0,0.4); }'
    + '.leaflet-div-icon { background:transparent !important; border:none !important; }'
    + '</style>'
    + '</head><body><div id="map"></div><script>'

    + 'var map = L.map("map",{zoomControl:false,attributionControl:false}).setView([' + lat + ',' + lng + '],' + zoom + ');'
    + 'L.tileLayer("https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=vi", { attribution: "Google Maps" }).addTo(map);'
    + 'var markerLayer = L.layerGroup().addTo(map);'
    + 'var pinLayer = L.layerGroup().addTo(map);'
    + 'var pinMap = {};'
    + 'var activeId = null;'
    + 'var userMarker = null;'
    + 'var userIcon = L.divIcon({ className:"custom-user-marker", html:"<div class=\\"user-location-dot\\"></div>", iconSize:[22,22], iconAnchor:[11,11] });'

    + 'var pinIcon = L.divIcon({ className:"pin-icon", html:"<div class=\\"pin-marker\\"></div>", iconSize:[30,30], iconAnchor:[15,30] });'
    + 'var pinIconActive = L.divIcon({ className:"pin-icon", html:"<div class=\\"pin-marker active\\"></div>", iconSize:[30,30], iconAnchor:[15,30] });'

    + 'function setUserLocation(lat,lng){'
    +   'var ll=[lat,lng];'
    +   'if(userMarker){userMarker.setLatLng(ll);}else{userMarker=L.marker(ll,{icon:userIcon}).addTo(map);}'
    +   'map.flyTo(ll,16);'
    + '}'

    + 'function loadPins(pins){'
    +   'window.ReactNativeWebView.postMessage(JSON.stringify({type:"DEBUG",payload:"loadPins count="+pins.length+" first="+JSON.stringify(pins[0])}));'
    +   'pinLayer.clearLayers();'
    +   'pinMap={};'
    +   'pins.forEach(function(p){'
    +     'var lat=p.latitude??p.lat??p.Latitude;'
    +     'var lng=p.longitude??p.lng??p.Longitude;'
    +     'if(lat==null||lng==null)return;'
    +     'var m=L.marker([lat,lng],{icon:pinIcon}).addTo(pinLayer);'
    +     'pinMap[p.id||p.Id]=m;'
    +     'm.on("click",function(){'
    +       'window.ReactNativeWebView.postMessage(JSON.stringify({type:"PIN_PRESS",payload:p}));'
    +     '});'
    +   '});'
    + '}'

    + 'function focusPin(id,lat,lng){'
    +   'if(activeId && pinMap[activeId]){pinMap[activeId].setIcon(pinIcon);}'
    +   'activeId=id;'
    +   'if(pinMap[id]){pinMap[id].setIcon(pinIconActive);}'
    +   'map.flyTo([lat,lng],16);'
    + '}'

    + 'function emitBounds(){'
    +   'var b=map.getBounds();'
    +   'window.ReactNativeWebView.postMessage(JSON.stringify({type:"BOUNDS_CHANGE",payload:{'
    +     'swLat:b.getSouth(),swLng:b.getWest(),neLat:b.getNorth(),neLng:b.getEast()'
    +   '}}));'
    + '}'

    + 'map.on("moveend",emitBounds);'
    + 'map.on("zoomend",emitBounds);'

    + 'function updateMarkers(data){'
    +   'markerLayer.clearLayers();'
    +   'data.forEach(function(p){'
    +     'var m=L.marker([p.lat,p.lng]).addTo(markerLayer);'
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
      if (msg.type === 'DEBUG') {
      }
      if (msg.type === 'PIN_PRESS' && onMarkerPress) {
        onMarkerPress(msg.payload);
      }
      if (msg.type === 'MARKER_PRESS' && onMarkerPress) {
        onMarkerPress(msg.payload);
      }
      if (msg.type === 'BOUNDS_CHANGE' && onBoundsChange) {
        onBoundsChange(msg.payload);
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