import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api/clientApi";

interface Client {
  _id: string;
  firstName: string;
  lastName: string;
  city: string;
  religion: string;
  designation: string;
  familyValues: string;
  statusTag: string;
  notes: string[];
}

export default function ClientDetailsPage() {
  const { id } = useParams();

  const [client, setClient] = useState<Client | null>(null);

  const [loading, setLoading] = useState(true);

  const [newNote, setNewNote] = useState("");

  const fetchClient = async () => {
    try {
      const response = await api.get(`/clients/${id}`);
      setClient(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClient();
  }, [id]);

  const addNote = async () => {
    if (!newNote.trim()) return;

    try {
      await api.post(`/clients/${id}/notes`, {
        note: newNote,
      });

      setNewNote("");

      fetchClient();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <h1>Loading...</h1>
      </div>
    );
  }

  if (!client) {
    return (
      <div className="p-8">
        <h1>Client not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">
          {client.firstName} {client.lastName}
        </h1>

        <Link
          to="/"
          className="bg-gray-600 text-white px-4 py-2 rounded"
        >
          Back
        </Link>
      </div>

      {/* Client Info */}
      <div className="border rounded-lg p-6 shadow mb-8">

        <h2 className="text-xl font-semibold mb-4">
          Profile Information
        </h2>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <strong>Status:</strong> {client.statusTag}
          </div>

          <div>
            <strong>City:</strong> {client.city}
          </div>

          <div>
            <strong>Religion:</strong> {client.religion}
          </div>

          <div>
            <strong>Profession:</strong> {client.designation}
          </div>

          <div>
            <strong>Family Values:</strong> {client.familyValues}
          </div>

        </div>
      </div>

      {/* Notes */}
      <div className="border rounded-lg p-6 shadow mb-8">

        <h2 className="text-xl font-semibold mb-4">
          Notes
        </h2>

        {client.notes?.length > 0 ? (
          <ul className="space-y-2 mb-4">
            {client.notes.map((note, index) => (
              <li
                key={index}
                className="border rounded p-2"
              >
                {note}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mb-4 text-gray-500">
            No notes available.
          </p>
        )}

        <div className="flex gap-2">

          <input
            type="text"
            value={newNote}
            onChange={(e) =>
              setNewNote(e.target.value)
            }
            placeholder="Enter a note..."
            className="
              flex-1
              border
              rounded
              px-3
              py-2
            "
          />

          <button
            onClick={addNote}
            className="
              bg-green-600
              text-white
              px-4
              py-2
              rounded
            "
          >
            Add Note
          </button>

        </div>

      </div>

      {/* Actions */}
      <div className="flex gap-4">

        <Link
          to={`/clients/${client._id}/matches`}
          className="
            bg-blue-600
            text-white
            px-6
            py-3
            rounded
          "
        >
          Find Matches
        </Link>

      </div>

    </div>
  );
}