
'use client';

import { notFound, useRouter } from 'next/navigation';
import { ALL_LECTURES, COURSES } from '@/lib/data';
import { ArrowLeft, Download, FileText, Film, Hand, Mic, Video, Camera, CameraOff, MicOff, PhoneOff, Settings, MessageSquare, PanelRightOpen, PanelRightClose } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useEffect, useRef, useState, use } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { LiveChat } from '@/components/live-chat';

export default function LectureDetailPage({
  params,
}: {
  params: { lectureId: string };
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const lecture = ALL_LECTURES.find((l) => l.id === resolvedParams.lectureId);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const { toast } = useToast();
  const [videoQuality, setVideoQuality] = useState('480p');
  const [isChatOpen, setIsChatOpen] = useState(true);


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
      getCameraStream();
    }
    
    return () => {
      stopCameraStream();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lecture?.isLive]);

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
    if (stream) {
      stream.getVideoTracks().forEach(track => {
        track.enabled = !isCameraOn;
      });
      setIsCameraOn(!isCameraOn);
      toast({
        title: !isCameraOn ? 'Camera On' : 'Camera Off',
      });
    }
  };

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

  const handleEndCall = () => {
    stopCameraStream();
    if(course) {
      router.push(`/courses/${course.id}`);
    } else {
      router.push('/dashboard');
    }
    toast({
      title: "You left the session."
    });
  }

  const getQualityLabel = (quality: string) => {
    if (quality === 'audio') return 'Audio Only';
    return `${quality}`;
  };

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
      
      {lecture.isLive ? (
        <div className="flex gap-4">
            <Card className="overflow-hidden flex-1">
            <CardContent className="p-0">
                <div className="relative aspect-video bg-black flex items-center justify-center">
                    <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    {!isCameraOn && (
                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-secondary rounded-md">
                            <CameraOff className="h-16 w-16 text-secondary-foreground opacity-50" />
                            <p className="mt-2 text-secondary-foreground">Your camera is off</p>
                        </div>
                    )}
                    <div className="absolute top-4 right-4 z-10">
                        <Button
                            onClick={() => setIsChatOpen(!isChatOpen)}
                            variant="outline"
                            size="icon"
                            className="bg-card/50 hover:bg-card/80"
                        >
                            {isChatOpen ? <PanelRightClose /> : <PanelRightOpen />}
                        </Button>
                    </div>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/50 backdrop-blur-sm p-3 rounded-xl flex justify-center gap-3">
                        <Button
                            onClick={toggleMic}
                            variant={isMicOn ? 'outline' : 'destructive'}
                            size="icon"
                            className="rounded-full w-14 h-14"
                        >
                            {isMicOn ? <Mic /> : <MicOff />}
                        </Button>
                        <Button
                            onClick={toggleCamera}
                            variant={isCameraOn ? 'outline' : 'destructive'}
                            size="icon"
                            className="rounded-full w-14 h-14"
                        >
                            {isCameraOn ? <Camera /> : <CameraOff />}
                        </Button>
                        <Button
                            onClick={toggleRaiseHand}
                            variant={isHandRaised ? 'default' : 'outline'}
                            size="icon"
                            className="rounded-full w-14 h-14"
                        >
                            <Hand />
                        </Button>
                        <Button
                            onClick={handleEndCall}
                            variant="destructive"
                            size="icon"
                            className="rounded-full w-14 h-14"
                        >
                            <PhoneOff />
                        </Button>
                    </div>
                </div>
                {hasCameraPermission === false && (
                    <div className="p-4">
                    <Alert variant="destructive">
                        <AlertTitle>Camera & Mic Access Required</AlertTitle>
                        <AlertDescription>
                        Please allow camera and microphone access in your browser settings to participate in the live session.
                        </AlertDescription>
                    </Alert>
                    </div>
                )}
            </CardContent>
            </Card>
            {isChatOpen && <LiveChat />}
        </div>

      ) : (
        <Card className="overflow-hidden">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2 text-2xl">
              <Video />
              Lecture Recording
            </CardTitle>
            <CardDescription>
              Playback of the recorded lecture. Select a quality setting to save bandwidth.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-secondary rounded-lg flex items-center justify-center border">
                <div className="text-center text-secondary-foreground">
                    <Film className="h-16 w-16 mx-auto opacity-50"/>
                    <p className="mt-2 font-semibold">Playing at {getQualityLabel(videoQuality)} quality</p>
                    <p className="text-sm text-muted-foreground">Optimized for low bandwidth</p>
                </div>
            </div>
            <div className="mt-4 flex justify-end">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline"><Settings className="mr-2" /> Video Quality</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Playback Quality</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuRadioGroup value={videoQuality} onValueChange={setVideoQuality}>
                    <DropdownMenuRadioItem value="720p">High (720p)</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="480p">Standard (480p)</DropdownMenuRadioItem>
                    <DropdownMenuRadioItem value="audio">Audio Only</DropdownMenuRadioItem>
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
        </Card>
      )}
      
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

    

    