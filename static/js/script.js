const passwordForm = document.getElementById("passwordForm")
const passwordOutput = document.getElementById("passwordOutput")
const lengthInput = document.getElementById("length")
const lengthValue = document.getElementById("lengthValue")
const uppercaseInput = document.getElementById("uppercase")
const lowercaseInput = document.getElementById("lowercase")
const numbersInput = document.getElementById("numbers")
const symbolsInput = document.getElementById("symbols")
const excludeAmbiguousInput = document.getElementById("excludeAmbiguous")
const copyButton = document.getElementById("copyButton")
const messageElement = document.getElementById("message")
const strengthBar = document.getElementById("strengthBar")
const strengthLabel = document.getElementById("strengthLabel")
const scoreValue = document.getElementById("scoreValue")
const entropyValue = document.getElementById("entropyValue")
const detailsList = document.getElementById("detailsList")
const historyList = document.getElementById("historyList")
const emptyHistory = document.getElementById("emptyHistory")
const clearHistoryButton = document.getElementById("clearHistory")

const historyKey = "passwordlab_python_history"
const maxHistoryItems = 6
let currentPassword = ""

function getHistory() {
    const storedHistory = localStorage.getItem(historyKey)

    if (!storedHistory) {
        return []
    }

    try {
        return JSON.parse(storedHistory)
    } catch {
        return []
    }
}

function saveHistory(history) {
    localStorage.setItem(historyKey, JSON.stringify(history))
}

function showMessage(message, type) {
    messageElement.textContent = message
    messageElement.className = type === "success" ? "message active success" : "message active"
}

function clearMessage() {
    messageElement.textContent = ""
    messageElement.className = "message"
}

function getOptions() {
    return {
        length: Number(lengthInput.value),
        uppercase: uppercaseInput.checked,
        lowercase: lowercaseInput.checked,
        numbers: numbersInput.checked,
        symbols: symbolsInput.checked,
        excludeAmbiguous: excludeAmbiguousInput.checked
    }
}

function updateStrength(data) {
    strengthBar.style.width = `${data.score}%`
    strengthLabel.textContent = data.strength
    scoreValue.textContent = `${data.score}%`
    entropyValue.textContent = `Entropia: ${data.entropy} bits`
    detailsList.innerHTML = ""

    data.details.forEach((detail) => {
        const item = document.createElement("li")
        item.textContent = detail
        detailsList.appendChild(item)
    })
}

function addHistory(data) {
    const history = getHistory()

    history.unshift({
        password: data.password,
        strength: data.strength,
        score: data.score,
        createdAt: new Date().toLocaleString("pt-BR")
    })

    saveHistory(history.slice(0, maxHistoryItems))
    renderHistory()
}

function renderHistory() {
    const history = getHistory()
    historyList.innerHTML = ""

    if (!history.length) {
        emptyHistory.classList.remove("hidden")
        return
    }

    emptyHistory.classList.add("hidden")

    history.forEach((item) => {
        const container = document.createElement("div")
        const password = document.createElement("div")
        const info = document.createElement("div")
        const strength = document.createElement("span")
        const date = document.createElement("span")

        container.className = "history-item"
        password.className = "history-password"
        info.className = "history-info"

        password.textContent = item.password
        strength.textContent = `${item.strength} · ${item.score}%`
        date.textContent = item.createdAt

        info.appendChild(strength)
        info.appendChild(date)
        container.appendChild(password)
        container.appendChild(info)
        historyList.appendChild(container)
    })
}

async function generatePassword() {
    clearMessage()

    try {
        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(getOptions())
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
            showMessage(data.message || "Não foi possível gerar a senha.", "error")
            return
        }

        currentPassword = data.password
        passwordOutput.textContent = data.password
        updateStrength(data)
        addHistory(data)
        showMessage("Senha gerada com sucesso.", "success")
    } catch {
        showMessage("Erro ao conectar com o servidor Flask.", "error")
    }
}

async function copyPassword() {
    if (!currentPassword) {
        showMessage("Gere uma senha antes de copiar.", "error")
        return
    }

    try {
        await navigator.clipboard.writeText(currentPassword)
        showMessage("Senha copiada para a área de transferência.", "success")
    } catch {
        showMessage("Não foi possível copiar a senha.", "error")
    }
}

function clearHistory() {
    localStorage.removeItem(historyKey)
    renderHistory()
}

lengthInput.addEventListener("input", () => {
    lengthValue.textContent = lengthInput.value
})

passwordForm.addEventListener("submit", (event) => {
    event.preventDefault()
    generatePassword()
})

copyButton.addEventListener("click", copyPassword)
clearHistoryButton.addEventListener("click", clearHistory)

renderHistory()
