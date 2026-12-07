import { useEffect, useState } from "react";

import CategoryForm from "../../components/admin/CategoryForm";

import {
  categoryService as service,
} from "../../services/categoryService";

import {
  getErrorMessage,
} from "../../utils/validation";

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);

  const [subs, setSubs] = useState([]);

  const [error, setError] = useState("");

  async function load() {
    try {
      const [categories, subs] = await Promise.all([
        service.getAdmin(),
        service.getAdminSubcategories(),
      ]);

      setCategories(categories);
      setSubs(subs);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function action(fn) {
    try {
      await fn();
      await load();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  async function rename(item, subcategory = false) {
    const name = window.prompt("New name", item.name);

    if (!name?.trim()) return;

    await action(() =>
      subcategory
        ? service.updateSubcategory(item._id, { name })
        : service.update(item._id, { name })
    );
  }

  return (
    <>
      <h1>Manage Categories</h1>

      {error && <p className="admin-error">{error}</p>}

      <div className="split">
        <CategoryForm
          onSave={async (data) => {
            await service.create(data);
            await load();
          }}
        />

        <CategoryForm
          isSubcategory
          categories={categories}
          onSave={async (data) => {
            await service.createSubcategory(data);
            await load();
          }}
        />
      </div>

      <div className="card card-body spaced">
        {categories.map((c) => (
          <section key={c._id}>
            <div className="between">
              <h3>
                {c.name} {!c.active && "(Hidden)"}
              </h3>

              <div className="actions">
                <button
                  className="btn outline"
                  onClick={() => rename(c)}
                >
                  Rename
                </button>

                <button
                  className="btn outline"
                  onClick={() => action(() =>
                    service.update(c._id, {
                      active: !c.active,
                    })
                  )}
                >
                  {c.active ? "Hide" : "Show"}
                </button>

                <button
                  className="plain red"
                  onClick={() => {
                    if (window.confirm("Delete category?")) {
                      action(() => service.remove(c._id));
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </div>

            {subs
              .filter(
                (s) => s.category?._id === c._id
              )
              .map((s) => (
                <div className="between card-body" key={s._id}>
                  <span>
                    ↳ {s.name} {!s.active && "(Hidden)"}
                  </span>

                  <div className="actions">
                    <button
                      className="plain"
                      onClick={() => rename(s, true)}
                    >
                      Rename
                    </button>

                    <button
                      className="plain"
                      onClick={() => action(() =>
                        service.updateSubcategory(s._id, {
                          active: !s.active,
                        })
                      )}
                    >
                      {s.active ? "Hide" : "Show"}
                    </button>

                    <button
                      className="plain red"
                      onClick={() => {
                        if (window.confirm("Delete subcategory?")) {
                          action(() =>
                            service.removeSubcategory(s._id)
                          );
                        }
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}

            <hr />
          </section>
        ))}
      </div>
    </>
  );
}