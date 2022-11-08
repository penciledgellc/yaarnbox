import React,{useEffect,useRef} from 'react';

const Video = ({stream,socketId}) => {
    const localVideoRef = useRef();
    const videoId  = `${socketId}-videoStream`
    useEffect(() => {
        const video = localVideoRef.current;
    
        video.srcObject = stream;
        video.controls=false
    
        video.onloadedmetadata = () => {
          video.play();
        };
      }, [stream]);

    

     
return(
    <video id={videoId}
      // className="local_screen_share_preview" 
      style={{pointerEvents:"none"}}
      muted autoPlay ref={localVideoRef} controls={false}/>
     )
}

export default Video;