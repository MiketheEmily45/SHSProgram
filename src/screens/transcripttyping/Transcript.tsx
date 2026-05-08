import { useState } from "react";
import Navbar from "../../components/navbar/Navbar";
import Card from "../../components/cards/CardTranscript";
import Footbar from "../../components/footbar/Footbar";

type TranscriptCard = {
    id: string;
    title: string;
    content: string;
};

export default function Transcript() {
    const [cards, setCards] = useState<TranscriptCard[]>([
        { id: "card-1", title: "Card 1", content: "" },
    ]);
    // This is a function that adds a new card to the transcript. It generates a unique identifier for the new card using the current timestamp and appends it to the existing list of cards in the state.
    const addCard = () => {
        setCards((current) => [
            ...current,
            {
                id: `card-${Date.now()}`,
                title: "",
                content: "",
            },
        ]);
    };
    // This is a function that updates the title of a specific card in the transcript based on its unique identifier (id).
    const updateCardTitle = (id: string, newTitle: string) => {
        setCards((current) => current.map((card) => (card.id === id ? { ...card, title: newTitle } : card)));
    };
    // This is a function that updates the content of a specific card in the transcript based on its unique identifier (id).
    const updateCardContent = (id: string, newContent: string) => {
        setCards((current) => current.map((card) => (card.id === id ? { ...card, content: newContent } : card)));
    };
    // This is a function that deletes a specific card from the transcript based on its unique identifier (id).
    const deleteCard = (id: string) => {
        setCards((current) => current.filter((card) => card.id !== id));
    };
    // This is a function that clears all cards from the transcript. It sets the state of cards to an empty array, effectively removing all existing cards from the UI.
    const clearCards = () => {
        setCards([]);
    };

    return (
        <div className="transcript min-h-screen flex flex-col">
            <Navbar />
            <div className="flex flex-1 min-h-0">
                <div className="w-2/12 bg-azureblue" />
                <main className="flex-1 mx-5 mt-6 min-h-0">
                    <div className="mb-6 flex flex-wrap items-center gap-3">
                        <button
                            type="button"
                            onClick={clearCards}
                            className="rounded-2xl bg-gray-200 px-4 py-2 text-black hover:bg-gray-300 transition duration-500 border-1"
                        >
                            Clear all
                        </button>
                    </div>

                    <div className="space-y-4">
                        {cards.length === 0 ? (
                            <div className="rounded-3xl bg-slate-200 p-6 text-center text-gray-700">
                                No cards available. Click “Add card” to create one.
                            </div>
                        ) : (
                            cards.map((card) => (
                                <Card
                                    key={card.id}
                                    id={card.id}
                                    title={card.title}
                                    content={card.content}
                                    onTitleChange={updateCardTitle}
                                    onContentChange={updateCardContent}
                                    onDelete={deleteCard}
                                />
                            ))
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={addCard}
                        className="rounded-2xl bg-yellow border-1 text-black px-4 py-2 hover:bg-orange transition duration-300 mt-3"
                    >
                        +
                    </button>
                </main>
                <div className="w-2/12 bg-azureblue" />
            </div>
            <Footbar />
        </div>
    );
}