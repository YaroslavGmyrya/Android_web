'use client';

import { useEffect, useRef, useState } from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import OSM from "ol/source/OSM";
import Heatmap from "ol/layer/Heatmap";
import VectorSource from "ol/source/Vector";
import Feature from "ol/Feature";
import Point from "ol/geom/Point";
import { fromLonLat } from "ol/proj";
import { AndroidData } from "../types/AndroidData";

import Info from "../components/info"

function norm_rssi(rssi:number) : number{
  const max_rssi = -40;
  const min_rssi = -120;

  return (rssi - min_rssi) / (max_rssi - min_rssi);
}

export default function My_map({ android_info }: { android_info?: AndroidData }) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstance = useRef<Map | null>(null);
  const heatmapSourceRef = useRef<VectorSource>(new VectorSource());

  const defaultPoint = { lat: 55.030199, lon: 82.920430 };

  const [points, setPoints] = useState<{ lat: number; lon: number}[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    const heatmapLayer = new Heatmap({
      source: heatmapSourceRef.current,
      blur: 12,
      radius: 7,
      gradient: ["red", "orange", "yellow", "green"],
    });

    const map = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
          background:'gray',

        }),
        
        heatmapLayer,
      ],
      view: new View({
        center: fromLonLat([defaultPoint.lon, defaultPoint.lat]),
        zoom: 12,
      }),
    });

    mapInstance.current = map;
  }, []);

  //upadate map
  useEffect(() => {
    if (!mapInstance.current) return;
    if (!android_info?.latitude || !android_info?.longitude || !android_info?.rssi) return;
    //if (android_info.speed !== undefined && android_info.speed <= 0.5) return;

    const newPoint = { lat: android_info.latitude, lon: android_info.longitude};
    const newPoints = [...points, newPoint];
    setPoints(newPoints);

    const feature = new Feature({
      geometry: new Point(fromLonLat([newPoint.lon, newPoint.lat])),
      weight: norm_rssi(android_info.rssi), 
    });
    heatmapSourceRef.current.addFeature(feature);

  }, [android_info]);

  return (
    <>
      <div className="z-[1]" ref={mapRef} style={{ width: "100%", height: "100%" }}/>
      <Info android_info={android_info}/>
    </>

  );
}
