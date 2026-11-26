
(function () {
  "use strict";

  var KEY = "simple.todo.v1";
  var tasks = [];

  function $(id) {
    return document.getElementById(id);
  }

  function uid() {
    return Date.now().toString(36) +
      Math.random().toString(36).slice(2, 6);
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(tasks));
    } catch (e) {}
  }

  function load() {
    var r = null;

    try {
      r = localStorage.getItem(KEY);
    } catch (e) {}

    if (r === null) {
      tasks = [
        ["Buy groceries", 0],
        ["Call Alice", 0],
        ["Write report", 1],
        ["Exercise", 0],
        ["Read book", 1],
        ["Pay bills", 0]
      ].map(function (a) {
        return {
          id: uid(),
          text: a[0],
          done: !!a[1]
        };
      });

      save();
      return;
    }

    try {
      var a = JSON.parse(r);
      tasks = Array.isArray(a) ? a : [];
    } catch (e) {
      tasks = [];
    }
  }

  function render() {
    var ul = $("list");
    ul.innerHTML = "";

    if (!tasks.length) {
      var e = document.createElement("li");
      e.className = "empty";
      e.textContent =
        "No tasks yet. Type one above and tap Add Task.";
      ul.appendChild(e);
    }

    tasks.forEach(function (t) {
      var li = document.createElement("li");

      if (t.done) li.className = "done";

      var lb = document.createElement("label");
      var cb = document.createElement("input");

      cb.type = "checkbox";
      cb.checked = t.done;

      cb.addEventListener("change", function () {
        t.done = cb.checked;
        save();
        render();
      });

      var sp = document.createElement("span");
      sp.textContent = t.text;

      lb.appendChild(cb);
      lb.appendChild(sp);
      li.appendChild(lb);
      ul.appendChild(li);
    });

    var d = tasks.filter(function (t) {
      return t.done;
    }).length;

    $("stats").innerHTML = "";

    [
      ["Total", tasks.length],
      ["Completed", d],
      ["Incomplete", tasks.length - d]
    ].forEach(function (s) {
      var x = document.createElement("span");
      x.textContent = s[0] + ": " + s[1];
      $("stats").appendChild(x);
    });
  }

  function add() {
    var v = $("task").value.trim();

    if (!v) {
      $("task").focus();
      return;
    }

    tasks.push({
      id: uid(),
      text: v,
      done: false
    });

    $("task").value = "";
    save();
    render();
    $("task").focus();
  }

  $("add").addEventListener("click", add);

  $("task").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      add();
    }
  });

  $("complete").addEventListener("click", function () {
    tasks.forEach(function (t) {
      t.done = true;
    });

    save();
    render();
  });

  $("delete").addEventListener("click", function () {
    tasks = tasks.filter(function (t) {
      return !t.done;
    });

    save();
    render();
  });

  load();
  render();
})();
