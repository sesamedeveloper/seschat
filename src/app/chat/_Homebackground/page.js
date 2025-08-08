'use client';
import { useEffect } from 'react';
const Homepagbackground = () => {
  useEffect(() => {
    // Inject the external script only once
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/gh/logspace-ai/langflow-embedded-chat@v1.0.7/dist/build/static/js/bundle.min.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script); // Cleanup on unmount
    };
  }, []);

  return (
    <div>
      <div>
        <div className="embedded-chat-container" style={{ width: '100%', maxWidth: '800px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
          <langflow-chat
            window_title="Travel Planning Agents With Memory_Patch_v2"
            flow_id="975c8682-58d7-474d-a486-0aac7d6a92a0"
            host_url="http://127.0.0.1:7860">
          </langflow-chat>
        </div>
      </div>
    </div>
  );
};

export default Homepagbackground;
