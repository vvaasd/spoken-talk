'use client';
'use no memo';

import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Loader2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import React from 'react';
import type WaveSurfer from 'wavesurfer.js';
import TimelinePlugin from 'wavesurfer.js/dist/plugins/timeline.esm.js';
import { cn, storageService } from '../../../lib/utils';
import { Button, Slider, Card, CardContent } from '../../kit';
import WavesurferPlayer from './wave-cn';

// ─── Types
export interface TimelineOptions {
  height?: number;
  timeInterval?: number;
  primaryLabelInterval?: number;
  secondaryLabelInterval?: number;
  fontSize?: string;
}

export interface WaveTimelineProps {
  src: string;
  title?: string;
  defaultVolume?: number;
  waveColor?: string;
  progressColor?: string;
  barWidth?: number;
  barGap?: number;
  barRadius?: number;
  waveHeight?: number;
  defaultZoom?: number;
  minZoom?: number;
  maxZoom?: number;
  topTimeline?: TimelineOptions | false;
  bottomTimeline?: TimelineOptions | false;
  onPlay?: () => void;
  onPause?: () => void;
  onFinish?: () => void;
  onTimeUpdate?: (currentTime: number, duration: number) => void;
  children?: React.ReactNode;
  className?: string;
}

export type WaveTimelineRef = {
  setTime: (timeInSeconds: number) => void;
};

// ─── Helpers
function formatTime(t: number): string {
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// ─── Component
export const WaveTimeline = React.forwardRef<
  WaveTimelineRef,
  WaveTimelineProps
>(
  (
    {
      src,
      title,
      defaultVolume = 0.8,
      waveColor,
      progressColor,
      barWidth = 2,
      barGap = 1,
      barRadius = 2,
      waveHeight = 120,
      defaultZoom = 50,
      minZoom = 10,
      maxZoom = 500,
      topTimeline = {},
      bottomTimeline = false,
      onPlay,
      onPause,
      onFinish,
      onTimeUpdate,
      children,
      className,
    }: WaveTimelineProps,
    ref
  ) => {
    const wavesurferRef = React.useRef<WaveSurfer | null>(null);

    const [isReady, setIsReady] = React.useState(false);
    const [isPlaying, setIsPlaying] = React.useState(false);
    const [volume, setVolume] = React.useState(defaultVolume);
    const [isMuted, setIsMuted] = React.useState(false);
    const [duration, setDuration] = React.useState(0);
    const [zoom, setZoom] = React.useState(defaultZoom);

    const [currentTime, setCurrentTime] = React.useState(0);

    React.useImperativeHandle(
      ref,
      () => ({
        setTime: (timeInSeconds: number) => {
          if (!wavesurferRef.current || !isReady) return;
          wavesurferRef.current.setTime(timeInSeconds);
        },
      }),
      [isReady]
    );

    // ── Memoized plugins ──────────────────────────────────────────────────────
    // Stable array reference — WavesurferPlayer uses reference equality to decide
    // whether to recreate the instance, so this must not change on every render.

    const plugins = React.useMemo(() => {
      if (typeof window === 'undefined') return [];
      const list: InstanceType<typeof TimelinePlugin>[] = [];

      if (topTimeline !== false) {
        list.push(
          TimelinePlugin.create({
            height: topTimeline.height ?? 20,
            insertPosition: 'beforebegin',
            timeInterval: topTimeline.timeInterval ?? 0.5,
            primaryLabelInterval: topTimeline.primaryLabelInterval ?? 5,
            secondaryLabelInterval: topTimeline.secondaryLabelInterval ?? 1,
            style: {
              fontSize: topTimeline.fontSize ?? '11px',
              color: 'var(--muted-foreground)',
              background: 'var(--muted)',
            },
          })
        );
      }

      if (bottomTimeline !== false) {
        list.push(
          TimelinePlugin.create({
            height: bottomTimeline.height ?? 14,
            timeInterval: bottomTimeline.timeInterval ?? 0.1,
            primaryLabelInterval: bottomTimeline.primaryLabelInterval ?? 1,
            secondaryLabelInterval: bottomTimeline.secondaryLabelInterval,
            style: {
              fontSize: bottomTimeline.fontSize ?? '10px',
              color: 'var(--muted-foreground)',
              background: 'var(--muted)',
            },
          })
        );
      }

      return list;
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [JSON.stringify(topTimeline), JSON.stringify(bottomTimeline)]);

    // ── Event handlers
    const handleReady = React.useCallback(
      (ws: WaveSurfer) => {
        wavesurferRef.current = ws;
        ws.setVolume(defaultVolume);
        setDuration(ws.getDuration());
        setIsReady(true);
      },
      [defaultVolume]
    );

    const handlePlay = React.useCallback(() => {
      setIsPlaying(true);
      onPlay?.();
    }, [onPlay]);

    const handlePause = React.useCallback(() => {
      setIsPlaying(false);
      onPause?.();
    }, [onPause]);

    const handleFinish = React.useCallback(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      (_ws: WaveSurfer) => {
        setIsPlaying(false);
        onFinish?.();
      },
      [onFinish]
    );

    const handleTimeupdate = React.useCallback(
      (ws: WaveSurfer) => {
        const t = ws.getCurrentTime();
        setCurrentTime(t);
        onTimeUpdate?.(t, ws.getDuration());
      },
      [onTimeUpdate]
    );

    const handleSeeking = React.useCallback((ws: WaveSurfer) => {
      setCurrentTime(ws.getCurrentTime());
    }, []);

    const handleDestroy = React.useCallback(() => {
      wavesurferRef.current = null;
      setIsReady(false);
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
    }, []);

    // ── Zoom ──────────────────────────────────────────────────────────────────
    const handleZoom = React.useCallback((v: number[]) => {
      const value = v[0];
      setZoom(value);
      wavesurferRef.current?.zoom(value);
    }, []);

    const zoomIn = React.useCallback(() => {
      const next = Math.min(zoom * 1.5, maxZoom);
      setZoom(next);
      wavesurferRef.current?.zoom(next);
    }, [zoom, maxZoom]);

    const zoomOut = React.useCallback(() => {
      const next = Math.max(zoom / 1.5, minZoom);
      setZoom(next);
      wavesurferRef.current?.zoom(next);
    }, [zoom, minZoom]);

    // ── Playback ──────────────────────────────────────────────────────────────
    const togglePlay = React.useCallback(
      () => wavesurferRef.current?.playPause(),
      []
    );

    const restart = React.useCallback(() => {
      if (!wavesurferRef.current || !isReady) return;
      wavesurferRef.current.setTime(0);
      wavesurferRef.current.play();
    }, [isReady]);

    const handleVolume = React.useCallback((v: number[]) => {
      const value = v[0];
      setVolume(value);
      setIsMuted(value === 0);
      wavesurferRef.current?.setVolume(value);
      storageService.set('spoken-talk-player-default-volume', value);
    }, []);

    const toggleMute = React.useCallback(() => {
      if (!wavesurferRef.current) return;
      const next = !isMuted;
      setIsMuted(next);
      wavesurferRef.current.setVolume(next ? 0 : volume);
      storageService.set(
        'spoken-talk-player-default-volume',
        next ? 0 : volume
      );
    }, [isMuted, volume]);

    const handleSeek = React.useCallback(
      ([v]: number[]) => {
        if (!wavesurferRef.current || !isReady) return;
        wavesurferRef.current.seekTo(v);
      },
      [isReady]
    );

    // ── Derived ───────────────────────────────────────────────────────────────
    const progress = duration > 0 ? currentTime / duration : 0;

    // ── Render ────────────────────────────────────────────────────────────────
    return (
      <Card
        className={cn(
          'w-full rounded-lg border-none bg-transparent p-4',
          className
        )}>
        <CardContent className="space-y-3 p-0">
          {/* Title */}
          {title && (
            <p className="text-foreground truncate text-sm font-medium">
              {title}
            </p>
          )}

          {/* Waveform + timeline */}
          <div className="border-border relative w-full overflow-hidden rounded-sm border">
            {!isReady && (
              <div
                className="bg-card/80 absolute inset-0 z-10 flex items-center justify-center backdrop-blur-[2px]"
                style={{ minHeight: waveHeight }}>
                <Loader2 className="text-muted-foreground h-5 w-5 animate-spin" />
              </div>
            )}
            <WavesurferPlayer
              url={src}
              waveColor={waveColor}
              progressColor={progressColor}
              height={waveHeight}
              barWidth={barWidth}
              barGap={barGap}
              barRadius={barRadius}
              minPxPerSec={defaultZoom}
              fillParent
              dragToSeek
              hideScrollbar
              plugins={plugins}
              onReady={handleReady}
              onPlay={handlePlay}
              onPause={handlePause}
              onFinish={handleFinish}
              onTimeupdate={handleTimeupdate}
              onSeeking={handleSeeking}
              onDestroy={handleDestroy}
            />
          </div>

          {/* Seek bar */}
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground w-10 shrink-0 text-right text-[11px] tabular-nums">
              {formatTime(currentTime)}
            </span>
            <Slider
              className="flex-1"
              value={[progress]}
              min={0}
              max={1}
              step={0.001}
              disabled={!isReady}
              onValueChange={handleSeek}
            />
            <span className="text-muted-foreground w-10 shrink-0 text-[11px] tabular-nums">
              {formatTime(duration)}
            </span>
          </div>

          {children}

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Playback */}
            <div className="flex items-center gap-1.5">
              <Button
                size="icon"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground h-8 w-8"
                disabled={!isReady}
                onClick={restart}
                aria-label="Restart">
                <RotateCcw size={15} />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="h-9 w-9"
                disabled={!isReady}
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause' : 'Play'}>
                {isPlaying ? <Pause size={17} /> : <Play size={17} />}
              </Button>
            </div>

            {/* Zoom */}
            <div className="flex max-w-50 flex-1 items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground h-7 w-7 shrink-0"
                disabled={!isReady || zoom <= minZoom}
                onClick={zoomOut}
                aria-label="Zoom out">
                <ZoomOut size={15} />
              </Button>
              <Slider
                value={[zoom]}
                min={minZoom}
                max={maxZoom}
                step={1}
                disabled={!isReady}
                onValueChange={handleZoom}
                aria-label="Zoom"
              />
              <Button
                size="icon"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground h-7 w-7 shrink-0"
                disabled={!isReady || zoom >= maxZoom}
                onClick={zoomIn}
                aria-label="Zoom in">
                <ZoomIn size={15} />
              </Button>
            </div>

            {/* Volume */}
            <div className="flex w-32 items-center gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="text-muted-foreground hover:text-foreground h-7 w-7 shrink-0"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}>
                {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
              </Button>
              <Slider
                value={[isMuted ? 0 : volume]}
                min={0}
                max={1}
                step={0.01}
                onValueChange={handleVolume}
                aria-label="Volume"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

export default WaveTimeline;
WaveTimeline.displayName = 'WaveTimeline';
