import { useEffect, useState } from "react";
import {
    listEvents,
    createEvent,
    listSales,
    createSale,
    updateSale,
} from "./services/api";
import "./App.css";

export default function App() {
    const [events, setEvents] = useState([]);
    const [sales, setSales] = useState([]);

    const [msg, setMsg] = useState("");

    const [eventForm, setEventForm] = useState({
        type: "",
        description: "",
        eventDateTime: "",
        salesStart: "",
        salesEnd: "",
        ticketPrice: 0,
    });

    const [saleForm, setSaleForm] = useState({
        eventId: 0,
        userId: "",
        quantity: 1,
        status: "EM_ABERTO",
    });

    const refreshAll = async () => {
        const [ev, sa] = await Promise.all([listEvents(), listSales()]);
        setEvents(ev || []);
        setSales(sa || []);
    };

    useEffect(() => {
        refreshAll().catch((e) => {
            console.error(e);
            setMsg("Erro ao carregar dados: " + e.message);
        });
    }, []);

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        setMsg("");

        const payload = {
            type: eventForm.type.trim(),
            description: eventForm.description.trim(),
            eventDateTime: eventForm.eventDateTime.trim(),
            salesStart: eventForm.salesStart.trim(),
            salesEnd: eventForm.salesEnd.trim(),
            ticketPrice: Number(eventForm.ticketPrice),
        };

        console.log("POST /events payload:", payload);

        try {
            await createEvent(payload);

            setEventForm({
                type: "",
                description: "",
                eventDateTime: "",
                salesStart: "",
                salesEnd: "",
                ticketPrice: 0,
            });

            await refreshAll();
            setMsg("✅ Evento cadastrado!");
        } catch (e2) {
            console.error(e2);
            setMsg("❌ Falhou ao cadastrar evento: " + e2.message);
        }
    };

    const handleCreateSale = async (e) => {
        e.preventDefault();
        setMsg("");

        if (!saleForm.eventId) {
            setMsg("❌ Selecione um evento.");
            return;
        }

        const payload = {
            event: { id: Number(saleForm.eventId) },
            quantity: Number(saleForm.quantity),
            status: saleForm.status,
            userId: saleForm.userId ? Number(saleForm.userId) : undefined,
        };

        console.log("POST /sales payload:", payload);

        try {
            await createSale(payload);

            setSaleForm({
                eventId: 0,
                userId: "",
                quantity: 1,
                status: "EM_ABERTO",
            });

            await refreshAll();
            setMsg("✅ Venda cadastrada!");
        } catch (e2) {
            console.error(e2);
            setMsg("❌ Falhou ao cadastrar venda: " + e2.message);
        }
    };

    const handleChangeStatus = async (sale, newStatus) => {
        setMsg("");

        try {
            const updated = { ...sale, status: newStatus };
            console.log("PUT /sales/" + sale.id, updated);

            await updateSale(sale.id, updated);
            await refreshAll();
            setMsg("✅ Status atualizado!");
        } catch (e2) {
            console.error(e2);
            setMsg("❌ Falhou ao atualizar status: " + e2.message);
        }
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>Admin - Sistema de Ingressos</h1>
                <p className="app-subtitle">
                    Gerencie eventos e vendas em uma interface mais leve e moderna.
                </p>
            </header>

            {msg && <div className="app-message">{msg}</div>}

            <div className="app-actions">
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() =>
                        refreshAll().catch((e) => {
                            console.error(e);
                            setMsg(e.message);
                        })
                    }
                >
                    Recarregar listas
                </button>
            </div>

            <main className="app-content">
                <section className="section-card">
                    <h2>1) Cadastro de Eventos</h2>

                    <form onSubmit={handleCreateEvent} className="form-grid">
                        <label className="form-field">
                            <span>Tipo</span>
                            <input
                                placeholder="Show, Palestra..."
                                value={eventForm.type}
                                onChange={(e) =>
                                    setEventForm({ ...eventForm, type: e.target.value })
                                }
                            />
                        </label>

                        <label className="form-field">
                            <span>Descrição</span>
                            <input
                                placeholder="Descrição do evento"
                                value={eventForm.description}
                                onChange={(e) =>
                                    setEventForm({
                                        ...eventForm,
                                        description: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="form-field">
                            <span>Data e hora</span>
                            <input
                                placeholder="YYYY-MM-DDTHH:MM:SS"
                                value={eventForm.eventDateTime}
                                onChange={(e) =>
                                    setEventForm({
                                        ...eventForm,
                                        eventDateTime: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="form-field">
                            <span>Início das vendas</span>
                            <input
                                placeholder="YYYY-MM-DDTHH:MM:SS"
                                value={eventForm.salesStart}
                                onChange={(e) =>
                                    setEventForm({
                                        ...eventForm,
                                        salesStart: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="form-field">
                            <span>Fim das vendas</span>
                            <input
                                placeholder="YYYY-MM-DDTHH:MM:SS"
                                value={eventForm.salesEnd}
                                onChange={(e) =>
                                    setEventForm({
                                        ...eventForm,
                                        salesEnd: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="form-field">
                            <span>Preço do ingresso</span>
                            <input
                                type="number"
                                placeholder="R$ 0,00"
                                value={eventForm.ticketPrice}
                                onChange={(e) =>
                                    setEventForm({
                                        ...eventForm,
                                        ticketPrice: Number(e.target.value),
                                    })
                                }
                            />
                        </label>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary">
                                Cadastrar Evento
                            </button>
                        </div>
                    </form>
                </section>

                <section className="section-card">
                    <h2>2) Lista de Vendas</h2>

                    {sales.length === 0 ? (
                        <p className="empty-text">Nenhuma venda cadastrada.</p>
                    ) : (
                        <div className="sales-list">
                            {sales.map((s) => (
                                <article key={s.id} className="sale-card">
                                    <div className="sale-info">
                                        <div>
                                            <strong>ID:</strong> {s.id}
                                        </div>
                                        <div>
                                            <strong>Status:</strong> {s.status}
                                        </div>
                                        <div>
                                            <strong>Quantidade:</strong> {s.quantity}
                                        </div>
                                        <div>
                                            <strong>Evento ID:</strong> {s.event?.id}
                                        </div>
                                    </div>

                                    <div className="sale-actions">
                                        <button
                                            type="button"
                                            className="btn btn-status-open"
                                            onClick={() => handleChangeStatus(s, "EM_ABERTO")}
                                        >
                                            Em Aberto
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-status-paid"
                                            onClick={() => handleChangeStatus(s, "PAGO")}
                                        >
                                            Pago
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-status-cancelled"
                                            onClick={() =>
                                                handleChangeStatus(s, "CANCELADO")
                                            }
                                        >
                                            Cancelado
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                <section className="section-card">
                    <h2>3) Cadastro de Venda</h2>

                    <form onSubmit={handleCreateSale} className="form-grid">
                        <label className="form-field">
                            <span>Evento</span>
                            <select
                                value={saleForm.eventId || ""}
                                onChange={(e) =>
                                    setSaleForm({
                                        ...saleForm,
                                        eventId: Number(e.target.value),
                                    })
                                }
                            >
                                <option value="">Selecione um evento</option>
                                {events.map((ev) => (
                                    <option key={ev.id} value={ev.id}>
                                        {ev.id} - {ev.description}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="form-field">
                            <span>User ID</span>
                            <input
                                placeholder="User ID (se existir no modelo)"
                                value={saleForm.userId}
                                onChange={(e) =>
                                    setSaleForm({
                                        ...saleForm,
                                        userId: e.target.value,
                                    })
                                }
                            />
                        </label>

                        <label className="form-field">
                            <span>Quantidade</span>
                            <input
                                type="number"
                                min="1"
                                value={saleForm.quantity}
                                onChange={(e) =>
                                    setSaleForm({
                                        ...saleForm,
                                        quantity: Number(e.target.value),
                                    })
                                }
                            />
                        </label>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary">
                                Cadastrar Venda
                            </button>
                        </div>
                    </form>
                </section>

                <section className="section-card">
                    <h2>Eventos carregados</h2>
                    {events.length === 0 ? (
                        <p className="empty-text">Nenhum evento cadastrado.</p>
                    ) : (
                        <ul className="events-list">
                            {events.map((ev) => (
                                <li key={ev.id}>
                                    <span className="event-id">#{ev.id}</span>
                                    <span className="event-type">{ev.type}</span>
                                    <span className="event-description">
                                        {ev.description}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </main>
        </div>
    );
}