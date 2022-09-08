import React,{useEffect,useRef} from 'react';
import { toggleFullScreen } from '../../../../utils/webRTCHandler';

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
    <video className='share-screen-video' id={videoId} muted autoPlay ref={localVideoRef} onClick={()=>toggleFullScreen(videoId)} controls={false}/>
     )
}

export default Video;