import React, { useState } from 'react';

interface InviteLinkProps {
    roomId: string;
}

const InviteLink: React.FC<InviteLinkProps> = ({ roomId }) => {
    const [copied, setCopied] = useState(false);

    const getShareableLink = () => {
        // Use the URL constructor for robust link creation. It correctly
        // handles the base URL and adds/replaces the hash fragment.
        const url = new URL(window.location.href);
        url.hash = `#/chat/${roomId}`;
        return url.href;
    };

    const shareableLink = getShareableLink();

    const copyLink = () => {
        navigator.clipboard.writeText(shareableLink).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <div className="bg-slate-800 p-3 text-center border-b border-slate-700">
            <div className="container mx-auto flex items-center justify-center gap-4 flex-wrap">
                <p className="text-slate-300 text-sm break-all">
                    Invite someone: <span className="font-mono bg-slate-700 p-1 rounded text-sky-300">{shareableLink}</span>
                </p>
                <button
                    onClick={copyLink}
                    className="flex-shrink-0 flex items-center gap-2 bg-sky-500 hover:bg-sky-600 text-white font-bold py-2 px-3 rounded-lg transition duration-300 text-sm shadow-md"
                >
                    {copied ? (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Copied!
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                            </svg>
                            Copy Link
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};

export default InviteLink;
