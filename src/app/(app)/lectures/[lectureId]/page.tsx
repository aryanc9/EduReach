
'use client';

import { notFound } from 'next/navigation';
import { ALL_LECTURES, COURSES } from '@/lib/data';
import { ArrowLeft, Download, FileText, Film, Hand, Mic, Video, Camera, CameraOff, MicOff } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEffect, useRef, useState, use } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function LectureDetailPage({
  params,
}: {
  params: { lectureId: string };
}) {
  const resolvedParams = use(params);
  const lecture = ALL_LECTURES.find((l) => l.id === resolvedParams.lectureId);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const { toast } = useToast();

  const getCameraStream = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      setStream(mediaStream);
      setHasCameraPermission(true);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing media devices:', error);
      setHasCameraPermission(false);
      setStream(null);
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
      toast({
        variant: 'destructive',
        title: 'Media Access Denied',
        description: 'Please enable camera and microphone permissions in your browser settings to join the live session.',
      });
    }
  };

  const stopCameraStream = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }
    }
  };
  
  useEffect(() => {
    if (lecture?.isLive) {
      if (isCameraOn) {
        getCameraStream();
      } else {
        stopCameraStream();
      }
    }
    
    return () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lecture?.isLive, isCameraOn]);

  if (!lecture) {
    notFound();
  }

  const course = COURSES.find(c => c.id === lecture.courseId);

  const handleDownload = (fileUrl: string, fileName: string) => {
    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast({
      title: 'Download Started',
      description: `Downloading ${fileName}...`,
    });
  };

  const toggleRaiseHand = () => {
    setIsHandRaised(!isHandRaised);
    toast({
      title: isHandRaised ? 'Hand Lowered' : 'Hand Raised',
      description: isHandRaised ? 'You have lowered your hand.' : 'The lecturer has been notified.',
    });
  };

  const toggleCamera = () => {
    setIsCameraOn(!isCameraOn);
    toast({
        title: !isCameraOn ? 'Camera On' : 'Camera Off',
    })
  }

  const toggleMic = () => {
    if (stream) {
        stream.getAudioTracks().forEach(track => {
            track.enabled = !isMicOn;
        });
        setIsMicOn(!isMicOn);
        toast({
            title: !isMicOn ? 'Microphone On' : 'Microphone Off',
        })
    }
  }

  return (
    <div className="space-y-8">
      <div>
        {course && (
            <Button asChild variant="ghost" className="mb-4 -ml-4">
                <Link href={`/courses/${course.id}`}>
                    <ArrowLeft className="mr-2" /> Back to {course.title}
                </Link>
            </Button>
        )}
        <div className="flex items-start justify-between">
            <div>
                <h1 className="text-4xl font-bold font-headline">{lecture.title}</h1>
                <p className="text-lg text-muted-foreground mt-1">
                {new Date(lecture.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </div>
            {lecture.isLive ? (
                <Badge className="text-base" size="lg"><Mic className="mr-2" /> Live</Badge>
            ) : (
                <Badge className="text-base" size="lg" variant="secondary">Recorded</Badge>
            )}
        </div>
      </div>
      
      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-2xl">
            <Video />
            {lecture.isLive ? 'Live Session' : 'Lecture Recording'}
          </CardTitle>
          <CardDescription>
            {lecture.isLive ? 'You have joined the live session. Your camera and microphone are now active.' : 'Playback of the recorded lecture. Visuals are kept minimal to save bandwidth.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
            {lecture.isLive ? (
              <div className="space-y-4">
                <div className="relative">
                    <video ref={videoRef} className="w-full aspect-video rounded-md bg-secondary border" autoPlay muted playsInline />
                    {!isCameraOn && (
                        <div className="absolute inset-0 flex items-center justify-center bg-secondary rounded-md">
                            <CameraOff className="h-16 w-16 text-secondary-foreground opacity-50" />
                        </div>
                    )}
                </div>
                {hasCameraPermission === false && (
                  <Alert variant="destructive">
                    <AlertTitle>Camera & Mic Access Required</AlertTitle>
                    <AlertDescription>
                      Please allow camera and microphone access in your browser settings to participate in the live session.
                    </AlertDescription>
                  </Alert>
                )}
                 <div className="flex justify-center gap-4 flex-wrap">
                    <Button
                        onClick={toggleMic}
                        variant={isMicOn ? 'outline' : 'destructive'}
                        size="lg"
                    >
                        {isMicOn ? <Mic className="mr-2"/> : <MicOff className="mr-2"/>}
                        {isMicOn ? 'Mute Mic' : 'Unmute Mic'}
                    </Button>
                    <Button
                        onClick={toggleCamera}
                        variant={isCameraOn ? 'outline' : 'destructive'}
                        size="lg"
                    >
                        {isCameraOn ? <Camera className="mr-2"/> : <CameraOff className="mr-2"/>}
                        {isCameraOn ? 'Turn Camera Off' : 'Turn Camera On'}
                    </Button>
                    <Button
                        onClick={toggleRaiseHand}
                        variant={isHandRaised ? 'default' : 'outline'}
                        size="lg"
                    >
                        <Hand className="mr-2" /> {isHandRaised ? 'Lower Hand' : 'Raise Hand'}
                    </Button>
                </div>
              </div>
            ) : (
              <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center border">
                  <div className="text-center text-secondary-foreground">
                      <Film className="h-16 w-16 mx-auto opacity-50"/>
                      <p className="mt-2 font-semibold">Video player placeholder</p>
                      <p className="text-sm text-muted-foreground">Optimized for low bandwidth</p>
                  </div>
              </div>
            )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Offline Access</CardTitle>
          <CardDescription>
            Download materials to study even without an internet connection.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" onClick={() => handleDownload('/placeholder-audio.mp3', `${lecture.title}.mp3`)}>
                <Download className="mr-2" />
                Download Audio (MP3)
            </Button>
            <Button variant="outline" onClick={() => handleDownload('/placeholder-slides.pdf', `${lecture.title}.pdf`)}>
                <FileText className="mr-2" />
                Download Slides (PDF)
            </Button>
        </CardContent>
      </Card>

    </div>
  );
}
