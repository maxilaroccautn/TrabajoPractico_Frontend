import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function InstructoresRegistro({
  AccionABMC,
  ItemInstructor,
  Grabar,
  Volver,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields, isValid, isSubmitted },
  } = useForm({ defaultValues: ItemInstructor });

  // Calculate the minimum birthdate to ensure the age is at least 12 years
  const today = new Date();
  const minDate = new Date(today.getFullYear() - 12, today.getMonth(), today.getDate()).toISOString().split('T')[0];

  const onSubmit = (data) => {
    console.log("soy on submit");
    console.log(data);
    data.Activo = true; // Set the Activo field to true before submitting the form
    Grabar(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="container-fluid">

        <fieldset disabled={AccionABMC === "C"}>

          {/* campo DNI */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="DNI" style={{ color: "#D7FB00" }}>
                DNI<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="integer"
                {...register("DNI", {
                  required: { value: true, message: "DNI es requerido" },
                  minLength: {
                    value: 8,
                    message: "DNI debe tener al menos 8 caracteres",
                  },
                  maxLength: {
                    value: 12,
                    message: "DNI debe tener como máximo 12 caracteres",
                  },
                })}
                autoFocus
                className={"form-control " + (errors.DNI ? "is-invalid" : "")}
              />
              {errors.DNI && touchedFields.DNI && (
                <div className="invalid-feedback">
                  {errors.DNI.message}
                </div>
              )}
            </div>
          </div>

          {/* campo nombre */}
          <div className="row">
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
                autoFocus
                className={
                  "form-control " + (errors?.Nombre ? "is-invalid" : "")
                }
              />
              {errors?.Nombre && touchedFields.Nombre && (
                <div className="invalid-feedback">
                  {errors?.Nombre?.message}
                </div>
              )}
            </div>
          </div>

          {/* campo apellido */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Apellido" style={{ color: "#D7FB00" }}>
                Apellido<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("Apellido", {
                  required: { value: true, message: "Apellido es requerido" },
                  minLength: {
                    value: 4,
                    message: "Apellido debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 55,
                    message: "Apellido debe tener como máximo 55 caracteres",
                  },
                })}
                autoFocus
                className={
                  "form-control " + (errors?.Apellido ? "is-invalid" : "")
                }
              />
              {errors?.Apellido && touchedFields.Apellido && (
                <div className="invalid-feedback">
                  {errors?.Apellido?.message}
                </div>
              )}
            </div>
          </div>

          {/* campo Email */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Email" style={{ color: "#D7FB00" }}>
                Email<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("Email", {
                  required: { value: true, message: "Email es requerido" },
                  minLength: {
                    value: 4,
                    message: "Email debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 55,
                    message: "Email debe tener como máximo 55 caracteres",
                  },
                })}
                autoFocus
                className={
                  "form-control " + (errors?.Email ? "is-invalid" : "")
                }
              />
              {errors?.Email && touchedFields.Email && (
                <div className="invalid-feedback">
                  {errors?.Email?.message}
                </div>
              )}
            </div>
          </div>

          {/* campo NumeroTelefono */}
          <div className="row">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="NumeroTelefono" style={{ color: "#D7FB00" }}>
                Número de Teléfono<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("NumeroTelefono", {
                  required: { value: true, message: "Número de Teléfono es requerido" },
                  minLength: {
                    value: 4,
                    message: "Número de Teléfono debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 55,
                    message: "Número de Teléfono debe tener como máximo 55 caracteres",
                  },
                })}
                autoFocus
                className={
                  "form-control " + (errors?.NumeroTelefono ? "is-invalid" : "")
                }
              />
              {errors?.NumeroTelefono && touchedFields.NumeroTelefono && (
                <div className="invalid-feedback">
                  {errors?.NumeroTelefono?.message}
                </div>
              )}
            </div>
          </div>

          {/* campo Fecha Nacimiento */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="FechaNacimiento" style={{ color: "#D7FB00" }}>
                Fecha Nacimiento<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="date"
                max={minDate} // Set the max date to ensure the minimum age is 12
                {...register("FechaNacimiento", {
                  required: { value: true, message: "Fecha Nacimiento es requerida" }
                })}
                className={"form-control " + (errors.FechaNacimiento ? "is-invalid" : "")}
              />
              <div className="invalid-feedback">
                {errors.FechaNacimiento?.message}
              </div>
            </div>
          </div>

          {/* campo Genero */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Genero" style={{ color: "#D7FB00" }}>
                Género<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <select
                {...register("Genero", {
                  required: { value: true, message: "Género es requerido" },
                })}
                className={"form-control" + (errors.Genero ? " is-invalid" : "")}
              >
                <option value="">Seleccionar</option>
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
              </select>
              <div className="invalid-feedback">{errors.Genero?.message}</div>
            </div>
          </div>

          {/* campo Direccion */}
          <div className="row mb-3">
            <div className="col-sm-4 col-md-3 offset-md-1">
              <label className="col-form-label" htmlFor="Direccion" style={{ color: "#D7FB00" }}>
                Dirección<span className="text-danger">*</span>:
              </label>
            </div>
            <div className="col-sm-8 col-md-6">
              <input
                type="text"
                {...register("Direccion", {
                  required: { value: true, message: "Dirección es requerida" },
                  minLength: {
                    value: 4,
                    message: "Dirección debe tener al menos 4 caracteres",
                  },
                  maxLength: {
                    value: 100,
                    message: "Dirección debe tener como máximo 100 caracteres",
                  },
                })}
                className={"form-control " + (errors.Direccion ? "is-invalid" : "")}
              />
              {errors.Direccion && touchedFields.Direccion && (
                <div className="invalid-feedback">
                  {errors.Direccion.message}
                </div>
              )}
            </div>
          </div>

        </fieldset>

        {/* Botones Grabar, Cancelar/Volver' */}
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

        {/* texto: Revisar los datos ingresados... */}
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
