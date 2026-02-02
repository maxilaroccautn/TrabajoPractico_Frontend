import React from "react";
import { useForm } from "react-hook-form";

export default function EquiposRegistro({
  AccionABMC,
  ItemEquipo,
  Grabar,
  Volver,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isValid, isSubmitted },
  } = useForm({ defaultValues: ItemEquipo });

  const onSubmit = (data) => {
    Grabar(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="container-fluid">
        <fieldset disabled={AccionABMC === "C"}>
          {/* campo nombre */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Nombre" style={{ color: "#D7FB00" }}>
                Nombre<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("Nombre", {
                  required: { value: true, message: "Nombre es requerido" },
                  minLength: {
                    value: 4,
                    message: "Nombre debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 55,
                    message: "Nombre debe tener como máximo 55 caracteres",
                  },
                })}
                className={"form-control " + (errors.Nombre ? "is-invalid" : "")}
              />
              {errors.Nombre && touchedFields.Nombre && (
                <div className="invalid-feedback">
                  {errors.Nombre.message}
                </div>
              )}
            </div>
          </div>

          {/* campo descripcion */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Descripcion" style={{ color: "#D7FB00" }}>
                Descripcion<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("Descripcion", {
                  required: { value: true, message: "Descripcion es requerido" },
                  minLength: {
                    value: 4,
                    message: "Descripcion debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 200,
                    message: "Descripcion debe tener como máximo 200 caracteres",
                  },
                })}
                className={"form-control " + (errors.Descripcion ? "is-invalid" : "")}
              />
              {errors.Descripcion && touchedFields.Descripcion && (
                <div className="invalid-feedback">
                  {errors.Descripcion.message}
                </div>
              )}
            </div>
          </div>

          {/* campo Fecha de Adquisición */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="FechaAdquisicion" style={{ color: "#D7FB00" }}>
                Fecha de Adquisición<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="date"
                {...register("FechaAdquisicion", {
                  required: { value: true, message: "Fecha de Adquisición es requerida" }
                })}
                className={"form-control " + (errors.FechaAdquisicion ? "is-invalid" : "")}
              />
              <div className="invalid-feedback">
                {errors.FechaAdquisicion?.message}
              </div>
            </div>
          </div>

          {/* campo Fecha del Último Mantenimiento */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="FechaUltimoMantenimiento" style={{ color: "#D7FB00" }}>
                Fecha del Último Mantenimiento<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="date"
                {...register("FechaUltimoMantenimiento", {
                  required: { value: true, message: "La Fecha del Último Mantenimiento es requerida" }
                })}
                className={"form-control " + (errors.FechaUltimoMantenimiento ? "is-invalid" : "")}
              />
              <div className="invalid-feedback">
                {errors.FechaUltimoMantenimiento?.message}
              </div>
            </div>
          </div>

          {/* campo Disponible */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Disponible" style={{ color: "#D7FB00" }}>
                Género<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <select
                {...register("Disponible", {
                  required: { value: true, message: "Disponibilidad es requerida" },
                })}
                className={"form-control" + (errors.Disponible ? " is-invalid" : "")}
              >
                <option value="">Seleccionar</option>
                <option value="true" >Si</option>
                <option value="false">No</option>
              </select>
              <div className="invalid-feedback">{errors.Disponible?.message}</div>
            </div>
          </div>
        </fieldset>

        <hr />
        <div className="row justify-content-center">
          <div className="col text-center botones">
            {AccionABMC !== "C" && (
              <button type="submit" className="btn btn-primary">
                <i className="fa fa-check"></i> Grabar
              </button>
            )}
            <button type="button" className="btn btn-warning" onClick={Volver}>
              <i className="fa fa-undo"></i> {AccionABMC === "C" ? " Volver" : " Cancelar"}
            </button>
          </div>
        </div>

        {!isValid && isSubmitted && (
          <div className="row alert alert-danger mensajesAlert">
            <i className="fa fa-exclamation-sign"></i>
            Revisar los datos ingresados...
          </div>
        )}
      </div>
    </form>
  );
}
