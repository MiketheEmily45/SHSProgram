import { useEffect, useRef } from "react";

type CardTranscriptProps = {
    id: string;
    title: string;
    content: string;
    onTitleChange: (id: string, newTitle: string) => void;
    onContentChange: (id: string, newContent: string) => void;
    onDelete: (id: string) => void;
};

export default function Card({ id, title, content, onTitleChange, onContentChange, onDelete }: CardTranscriptProps) {
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);

    const resizeTextarea = () => {
        if (!textareaRef.current) return;
        textareaRef.current.style.height = "auto";
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    };

    useEffect(() => {
        resizeTextarea();
    }, [content]);

    return (
        <div className="px-3 py-4 rounded-3xl border-solid border-2 w-full shadow-xl bg-azureblue">
            <div className="flex flex-wrap items-center gap-2 mb-3">
                <input
                    value={title}
                    onChange={(event) => onTitleChange(id, event.target.value)}
                    className="flex-1 px-3 py-2 text-xl font-semibold outline-none text-white"
                    placeholder="Card name"
                />
                <button
                    type="button"
                    onClick={() => onDelete(id)}
                    className="rounded-2xl bg-gray-200 px-3 py-2 text-black 
                    hover:bg-grey-300 transition duration-500 border-1"
                >
                    Delete
                </button>
            </div>
            <textarea
                ref={textareaRef}
                value={content}
                onChange={(event) => onContentChange(id, event.target.value)}
                onInput={resizeTextarea}
                rows={3}
                className="rounded-3xl px-3 py-4 border-2 mt-2 w-full bg-white outline-none overflow-hidden resize-none"
                placeholder="Please insert the transcript section here..."
            />
        </div>
    );
}