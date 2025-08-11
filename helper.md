<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TP : Todo-List</title>
    <link href="https://fonts.googleapis.com/css2?family=Raleway:wght@400;700&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="./app.js" type="module" defer></script>
    <style>
        body {
            font-family: "Raleway" sans-serif;
        }
        .form input:first-child {
            border: 1px solid #d8d2d2;
        }
        .active,
        .links a:hover {
            color: #FFF;
            padding: 8px;
            font-weight: bold;
            border-radius: 12px;
            background: rgb(5, 136, 188);
        }
    </style>
</head>
<body>
    <section class="container mx-auto max-w-[900px]" id="todos-list">
        <form class="form w-[100%] my-2 p-3" action="">
            <input class="p-2 outline-none text-sm font-bold rounded-lg w-[90%]" type="text" placeholder="Nouvelle tâche" name="todo-title">
            <button class="text-white p-[5px] font-bold  bg-sky-600 rounded-lg">Ajouter</button>
        </form>
        <div class="links mx-2">
            <a href="#" class="active text-white p-[5px] font-bold  bg-sky-600 rounded-lg">Toutes</a>
            <a href="#" class="text-black p-[5px] font-bold hover:text-white hover:bg-sky-600 hover:rounded-lg">À faire</a>
            <a href="#" class="text-black p-[5px] font-bold hover:text-white hover:bg-sky-600 hover:rounded-lg">Complétées</a>
        </div>
        <div class="todos my-8">
            <div class="todo-item m-3 flex w-[100%]">
                <div class="w-[82%]">
                    <input class="mr-2" type="checkbox" name="" id="todo-2">
                    <label class="font-bold" for="todo-2">Dire bonjour au début des vidéos</label>
                </div>
                <button class="mx-auto bg-red-600 p-[5px] rounded-lg font-bold text-white">Supprimer</button>
            </div>
        </div>
    </section>
</body>
</html>