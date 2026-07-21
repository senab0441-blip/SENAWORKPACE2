/* ==========================================================
   SENA WORKSPACE
   DASHBOARD.JS
   Dashboard Principal
   Versão 1.0
========================================================== */

/* ==========================================================
   CONFIGURAÇÕES
========================================================== */

const STORAGE_KEYS = {

    TASKS: "sena_tasks",

    FINANCES: "sena_finances",

    NOTES: "sena_notes"

};

/* ==========================================================
   ELEMENTOS
========================================================== */

const totalTasksElement =
document.getElementById("totalTasks");

const completedTasksElement =
document.getElementById("completedTasks");

const pendingTasksElement =
document.getElementById("pendingTasks");

const totalIncomeElement =
document.getElementById("totalIncome");

const totalExpenseElement =
document.getElementById("totalExpense");

const currentBalanceElement =
document.getElementById("currentBalance");

const recentTasksElement =
document.getElementById("recentTasks");

const financeChartElement =
document.getElementById("dashboardFinanceChart");

/* ==========================================================
   DADOS
========================================================== */

let tasks =
JSON.parse(
localStorage.getItem(
STORAGE_KEYS.TASKS
)
) || [];

let finances =
JSON.parse(
localStorage.getItem(
STORAGE_KEYS.FINANCES
)
) || [];

/* ==========================================================
   UTILIDADES
========================================================== */

function formatCurrency(value){

    return value.toLocaleString(

        "pt-BR",

        {

            style:"currency",

            currency:"BRL"

        }

    );

}

/* ==========================================================
   TAREFAS
========================================================== */

function calculateTasks(){

    const total =
    tasks.length;

    const completed =
    tasks.filter(

        task =>
        task.completed

    ).length;

    const pending =
    total - completed;

    if(totalTasksElement){

        totalTasksElement.textContent =
        total;

    }

    if(completedTasksElement){

        completedTasksElement.textContent =
        completed;

    }

    if(pendingTasksElement){

        pendingTasksElement.textContent =
        pending;

    }

}

/* ==========================================================
   TAREFAS RECENTES
========================================================== */

function renderRecentTasks(){

    if(!recentTasksElement)
    return;

    const latestTasks =
    [...tasks]

    .reverse()

    .slice(0,5);

    if(latestTasks.length === 0){

        recentTasksElement.innerHTML =

        `
        <p class="empty-state">
            Nenhuma tarefa encontrada.
        </p>
        `;

        return;

    }

    recentTasksElement.innerHTML =

    latestTasks.map(task =>

    `

    <div class="recent-task">

        <span class="task-status ${
            task.completed
            ? "completed"
            : "pending"
        }">

            ${
                task.completed
                ? "✔"
                : "•"
            }

        </span>

        <span class="task-name">

            ${task.text || task.nome}

        </span>

    </div>

    `

    ).join("");

}

/* ==========================================================
   FINANCEIRO
========================================================== */

function calculateFinances(){

    let receitas = 0;
    let despesas = 0;

    finances.forEach(item => {

        if(item.tipo === "receita"){

            receitas +=
            Number(item.valor);

        }

        if(item.tipo === "despesa"){

            despesas +=
            Number(item.valor);

        }

    });

    const saldo =
    receitas - despesas;

    if(totalIncomeElement){

        totalIncomeElement.textContent =
        formatCurrency(receitas);

    }

    if(totalExpenseElement){

        totalExpenseElement.textContent =
        formatCurrency(despesas);

    }

    if(currentBalanceElement){

        currentBalanceElement.textContent =
        formatCurrency(saldo);

        currentBalanceElement.classList.remove(

            "positive",

            "negative"

        );

        currentBalanceElement.classList.add(

            saldo >= 0
            ? "positive"
            : "negative"

        );

    }

    return {

        receitas,
        despesas

    };

}

/* ==========================================================
   CHART.JS
========================================================== */

let dashboardChart;

function createFinanceChart(){

    if(!financeChartElement)
    return;

    const values =
    calculateFinances();

    if(dashboardChart){

        dashboardChart.destroy();

    }

    dashboardChart =

    new Chart(

        financeChartElement,

        {

            type:"doughnut",

            data:{

                labels:[

                    "Receitas",

                    "Despesas"

                ],

                datasets:[{

                    data:[

                        values.receitas,

                        values.despesas

                    ],

                    backgroundColor:[

                        "#22c55e",

                        "#ef4444"

                    ],

                    borderWidth:0

                }]

            },

            options:{

                responsive:true,

                maintainAspectRatio:false,

                plugins:{

                    legend:{

                        position:"bottom",

                        labels:{

                            color:"#cbd5e1"

                        }

                    }

                }

            }

        }

    );

}

/* ==========================================================
   BOAS-VINDAS
========================================================== */

function greeting(){

    const greetingElement =
    document.getElementById("greeting");

    if(!greetingElement)
    return;

    const hour =
    new Date().getHours();

    let message =
    "";

    if(hour < 12){

        message =
        "Bom dia";

    }

    else if(hour < 18){

        message =
        "Boa tarde";

    }

    else{

        message =
        "Boa noite";

    }

    greetingElement.textContent =
    `${message}, Bernardo 👋`;

}

/* ==========================================================
   PRODUTIVIDADE
========================================================== */

function updateProductivity(){

    const productivityElement =
    document.getElementById(
    "productivity"
    );

    if(!productivityElement)
    return;

    if(tasks.length === 0){

        productivityElement.textContent =
        "0%";

        return;

    }

    const completed =
    tasks.filter(

        task =>
        task.completed

    ).length;

    const percentage =

    Math.round(

        (completed /
        tasks.length)

        * 100

    );

    productivityElement.textContent =

    percentage + "%";

}

/* ==========================================================
   RELÓGIO
========================================================== */

function startClock(){

    const clock =
    document.getElementById("clock");

    if(!clock)
    return;

    setInterval(() => {

        const now =
        new Date();

        clock.textContent =

        now.toLocaleTimeString(

            "pt-BR"

        );

    },1000);

}

/* ==========================================================
   DASHBOARD
========================================================== */

function loadDashboard(){

    calculateTasks();

    renderRecentTasks();

    calculateFinances();

    createFinanceChart();

    updateProductivity();

    greeting();

    startClock();

}

/* ==========================================================
   AUTO UPDATE
========================================================== */

window.addEventListener(

    "storage",

    () => {

        tasks =
        JSON.parse(

            localStorage.getItem(
            STORAGE_KEYS.TASKS
            )

        ) || [];

        finances =
        JSON.parse(

            localStorage.getItem(
            STORAGE_KEYS.FINANCES
            )

        ) || [];

        loadDashboard();

    }

);

/* ==========================================================
   INICIALIZAÇÃO
========================================================== */

document.addEventListener(

    "DOMContentLoaded",

    () => {

        loadDashboard();

    }

);

/* ==========================================================
   GLOBAL
========================================================== */

window.loadDashboard =
loadDashboard;


window.addEventListener("storage", (e) => {
    if (e.key === "sena_tasks" || e.key === "sena_finances" || e.key === "sena_events") {
        loadDashboardData();
    }
});

document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        loadDashboardData();
    }
});
/* ==========================================================
   END
========================================================== */