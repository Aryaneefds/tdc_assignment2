import { useEffect, useState } from "react";
import { api } from "../api/clientApi";
import type { Client } from "../types/client";
import { Link } from "react-router-dom";
import AppLayout from "../components/AppLayout";
const ClientsPage = () => {

  const [clients, setClients] =
    useState<Client[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchClients =
      async () => {

        try {

          const response =
            await api.get("/clients");

          setClients(response.data);
          console.log(response)

        } catch (error) {

          console.log(error);

        } finally {

          setLoading(false);

        }
      };

    fetchClients();

  }, []);

  if (loading) {
    return (
      <h1 className="p-8">
        Loading...
      </h1>
    );
  }

  return (
    <AppLayout>
    <div className="p-8">


      

      <h1
        className="
        text-3xl
        font-bold
        mb-6"
      >
        TDC Matchmaker Dashboard
      </h1>

      <div
        className="
        grid
        gap-4"
      >

        {clients.map(client => (

          <div
            key={client._id}
            className="
            border
            rounded-lg
            p-4
            shadow"
          >

            <h2
              className="
              text-xl
              font-semibold"
            >
              {client.firstName}
              {" "}
              {client.lastName}
            </h2>

            <p>
              {client.city}
            </p>

            <p>
              Status:
              {" "}
              {client.statusTag}
            </p>
            
            {client && client._id ? (
            <Link
            to={`/clients/${client._id}`}
            className="
                bg-blue-600
                text-white
                px-4
                py-2
                rounded
                inline-block
                mt-3
            "
            >
            View Profile
            </Link>
            ) : (
            <span className="text-gray-400">Loading Profile...</span>
            )}

          </div>

        ))}

      </div>

    </div>

    </AppLayout>
  );
};

export default ClientsPage;