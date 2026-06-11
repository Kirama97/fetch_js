

// ========== CONNEXION ==========
const btn_connexion = document.getElementById('btn1');

if (btn_connexion) {
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    btn_connexion.addEventListener("click", async (e) => {
        e.preventDefault();

        if (!email.value || !password.value) {
            alert("Veuillez remplir tous les champs");
            return;
        }

        const les_donnees = {
            email: email.value,
            password: password.value
        };

        try {
            const response = await fetch("http://localhost:3000/api/auth/connexion", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(les_donnees)
            });

            const result = await response.json();
            console.log(result);

            if (response.ok) {
                if (result.token) {
                    localStorage.setItem("token", result.token);
                }
                alert("Connexion réussie ");
                window.location.href = "home.html";
            } else {
                alert(result.message || "Identifiants incorrects");
            }

        } catch (error) {
            console.error(error);
            alert("Erreur serveur. Veuillez réessayer.");
        }
    });
}

// ========== INSCRIPTION ==========
const btn_inscription = document.getElementById('btn2');

if (btn_inscription) {
    const prenom = document.getElementById('prenom');
    const nom = document.getElementById('nom');
    const email = document.getElementById('email');
    const password = document.getElementById('password');

    btn_inscription.addEventListener("click", async (e) => {
        e.preventDefault();

        if (!prenom.value || !nom.value || !email.value || !password.value) {
            alert("Veuillez remplir tous les champs");
            return;
        }

        const les_donnees = {
            prenom: prenom.value,
            nom: nom.value,
            email: email.value,
            password: password.value
        };

        try {
            const response = await fetch("http://localhost:3000/api/auth/inscription", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(les_donnees)
            });

            const result = await response.json();
            console.log(result);

            if (response.ok) {
                alert("Inscription réussie ✔️ Vous pouvez maintenant vous connecter.");
                window.location.href = "index.html";
            } else {
                alert(result.message || "Erreur lors de l'inscription");
            }

        } catch (error) {
            console.error(error);
            alert("Erreur serveur. Veuillez réessayer.");
        }
    });
}