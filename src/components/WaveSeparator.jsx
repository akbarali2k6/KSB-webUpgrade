import './WaveSeparator.css';

export default function WaveSeparator() {
  return (
    <div className="wave-separator">
      <svg 
        preserveAspectRatio="none" 
        xmlns="http://www.w3.org/2000/svg" 
        width="100%" 
        height="120"
        viewBox="0 0 1600 277"
        className="wave-svg"
      >
        <path 
          fill="var(--primary)" 
          d="M-25.5,126S94.62,114.528,240,207s340-54,340-54,166.442-192.959,501-18,347-41,347-41,28.57-74.371,218-94V281H-24Z"
        />
        <path 
          fill="var(--white)" 
          d="M-13.5,235S80.185,227.711,223,135c145.885-94.7,316.864-34.83,476.666,15.921C872.568,205.831,1040.29,117.25,1137,60c132.8-78.609,295.57-81.607,488,25V280H-18Z"
        />
      </svg>
    </div>
  );
}
