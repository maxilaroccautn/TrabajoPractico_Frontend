import React from "react";
import { useForm } from "react-hook-form";

export default function ClasesRegistro({
  AccionABMC,
  ItemClase,
  Grabar,
  Volver,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isValid, isSubmitted },
  } = useForm({ defaultValues: ItemClase });

  const onSubmit = (data) => {
    Grabar(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="container-fluid">
        <fieldset disabled={AccionABMC === "C"}>
          
          {/* Campo Descripcion */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Descripcion" style={{ color: "#D7FB00" }}>
                Descripción<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                id="Descripcion"
                {...register("Descripcion", {
                  required: { value: true, message: "Descripción es requerida" },
                  minLength: {
                    value: 8,
                    message: "Descripción debe tener al menos 8 caracteres",
                  },
                  maxLength: {
                    value: 100,
                    message: "Descripción debe tener como máximo 100 caracteres",
                  },
                })}
                autoFocus
                className={"form-control " + (errors.Descripcion ? "is-invalid" : "")}
              />
              {errors.Descripcion && touchedFields.Descripcion && (
                <div className="invalid-feedback">
                  {errors.Descripcion.message}
                </div>
              )}
            </div>
          </div>

          {/* Campo Dia */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Dia" style={{ color: "#D7FB00" }}>
                Día<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                id="Dia"
                {...register("Dia", {
                  required: { value: true, message: "Día es requerido" },
                  minLength: {
                    value: 4,
                    message: "Día debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 10,
                    message: "Día debe tener como máximo 10 caracteres",
                  },
                })}
                className={"form-control " + (errors.Dia ? "is-invalid" : "")}
              />
              {errors.Dia && touchedFields.Dia && (
                <div className="invalid-feedback">
                  {errors.Dia.message}
                </div>
              )}
            </div>
          </div>

          {/* Campo HoraInicio */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="HoraInicio" style={{ color: "#D7FB00" }}>
                Hora de Inicio<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                id="HoraInicio"
                {...register("HoraInicio", {
                  required: { value: true, message: "Hora de Inicio es requerida" },
                  minLength: {
                    value: 4,
                    message: "Hora de Inicio debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 10,
                    message: "Hora de Inicio debe tener como máximo 10 caracteres",
                  },
                })}
                className={"form-control " + (errors.HoraInicio ? "is-invalid" : "")}
              />
              {errors.HoraInicio && touchedFields.HoraInicio && (
                <div className="invalid-feedback">
                  {errors.HoraInicio.message}
                </div>
              )}
            </div>
          </div>

          {/* Campo HoraFin */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="HoraFin" style={{ color: "#D7FB00" }}>
                Hora de Fin<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                id="HoraFin"
                {...register("HoraFin", {
                  required: { value: true, message: "Hora de Fin es requerida" },
                  minLength: {
                    value: 4,
                    message: "Hora de Fin debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 10,
                    message: "Hora de Fin debe tener como máximo 10 caracteres",
                  },
                })}
                className={"form-control " + (errors.HoraFin ? "is-invalid" : "")}
              />
              {errors.HoraFin && touchedFields.HoraFin && (
                <div className="invalid-feedback">
                  {errors.HoraFin.message}
                </div>
              )}
            </div>
          </div>

          {/* Campo Cupo */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Cupo" style={{ color: "#D7FB00" }}>
                Cupo<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="number"
                id="Cupo"
                {...register("Cupo", {
                  required: { value: true, message: "Cupo es requerido" },
                  minLength: {
                    value: 1,
                    message: "Cupo debe tener al menos 1 carácter",
                  },
                  maxLength: {
                    value: 3,
                    message: "Cupo debe tener como máximo 3 caracteres",
                  },
                })}
                className={"form-control " + (errors.Cupo ? "is-invalid" : "")}
              />
              {errors.Cupo && touchedFields.Cupo && (
                <div className="invalid-feedback">
                  {errors.Cupo.message}
                </div>
              )}
            </div>
          </div>

          {/* Campo IdTipoMembresia */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="IdTipoMembresia" style={{ color: "#D7FB00" }}>
                Id Tipo de Membresía<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                id="IdTipoMembresia"
                {...register("IdTipoMembresia", {
                  required: { value: true, message: "Id Tipo de Membresía es requerido" },
                  minLength: {
                    value: 1,
                    message: "Id Tipo de Membresía debe tener al menos 1 carácter",
                  },
                  maxLength: {
                    value: 3,
                    message: "Id Tipo de Membresía debe tener como máximo 3 caracteres",
                  },
                })}
                className={"form-control " + (errors.IdTipoMembresia ? "is-invalid" : "")}
              />
              {errors.IdTipoMembresia && touchedFields.IdTipoMembresia && (
                <div className="invalid-feedback">
                  {errors.IdTipoMembresia.message}
                </div>
              )}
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
