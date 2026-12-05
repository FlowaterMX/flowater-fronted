import { useState } from "react";

const teachers = [
    {
        id: 1,
        name: "Hugo Omar Alejandres Sánchez",
        role: "Épica: Back-end y Bases de Datos",
        img: "https://unsplash.com/photos/dLij9K4ObYY/download?force=true&w=800",
        bio: "Nos guió en todo el desarrollo del back-end: diseño y gestión de bases de datos, así como el uso de servicios de AWS como Aurora RDS.",
        skills: ["Back-end", "Bases de Datos", "AWS", "Aurora RDS"],
        profile: "https://experiencia21.tec.mx/courses/681849/users/16402",
    },
    {
        id: 2,
        name: "Gwendolyne Delgado García de la Cadena",
        role: "Épica: Front-end y Gestión de Proyectos",
        img: "https://unsplash.com/photos/3RHNNh_KjLo/download?force=true&w=800",
        bio: "Nos acompañó en el desarrollo del front-end y en la gestión del proyecto con SCRUM, incluyendo la certificación de SCRUM Fundamentals.",
        skills: ["Front-end", "Gestión de Proyectos", "SCRUM", "SCRUM Fundamentals"],
        profile: "https://experiencia21.tec.mx/courses/681849/users/1462",
    },
    {
        id: 3,
        name: "Ricardo Valera Velázquez",
        role: "Épica: Circuitos y Electrónica",
        img: "https://unsplash.com/photos/UmFa4sGknWw/download?force=true&w=800",
        bio: "Nos enseñó toda la parte de circuitos y electrónica, además de los fundamentos de lógica booleana.",
        skills: ["Circuitos", "Electrónica", "Lógica booleana"],
        profile: "https://experiencia21.tec.mx/courses/681849/users/16361",
    },
];

export default function TeacherCards() {
    const [selectedId, setSelectedId] = useState(null);
    const selected = teachers.find((t) => t.id === selectedId);

    return (
        <section>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {teachers.map((t) => {
                    const active = t.id === selectedId;
                    return (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setSelectedId(active ? null : t.id)}
                            aria-pressed={active}
                            className={`group overflow-hidden rounded-xl border bg-white text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${active
                                ? "border-sky-500 shadow-md"
                                : "border-slate-200 hover:border-sky-300 hover:shadow-sm"
                                }`}
                        >
                            <div className="aspect-[4/5] w-full overflow-hidden bg-slate-100">
                                <img
                                    src={t.img}
                                    alt={t.name}
                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                                />
                            </div>
                            <div className="border-t border-slate-100 p-4">
                                <h3 className="text-sm font-semibold text-slate-900">{t.name}</h3>
                                <p className="mt-0.5 text-xs text-sky-700">{t.role}</p>
                            </div>
                        </button>
                    );
                })}
            </div>

            <div className="mt-4 min-h-[150px]">
                {selected ? (
                    <article
                        key={selected.id}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                    >
                        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                            <h4 className="text-base font-semibold text-slate-900">
                                {selected.name}
                            </h4>
                            <span className="text-sm text-sky-700">{selected.role}</span>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                            {selected.bio}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                            {selected.skills.map((s) => (
                                <span
                                    key={s}
                                    className="rounded-md border border-sky-100 bg-white px-2.5 py-1 text-xs font-medium text-sky-800"
                                >
                                    {s}
                                </span>
                            ))}
                        </div>

                        <div className="mt-4 flex gap-4 border-t border-slate-200 pt-4 text-sm">
                            <a
                                href={selected.profile}
                                target="_blank"
                                rel="noreferrer"
                                className="font-medium text-sky-700 hover:underline"
                            >
                                Perfil en Experiencia21
                            </a>
                        </div>
                    </article>
                ) : (
                    <p className="pt-6 text-center text-sm text-slate-400">
                        Selecciona un docente para ver más información.
                    </p>
                )}
            </div>
        </section>
    );
}